/**
 * ReflectionTalks — the personal email after someone books a 1:1 trajectory.
 *
 * Tally puts every booking in a Google Sheet. Every few minutes this script looks for new rows
 * and sends each person one email from this Gmail account, in English or Dutch, with their first
 * name and the trajectory they chose. It writes every email it sends in a tab called “Mails sent”,
 * so nobody gets the same email twice and Sabina can see who was answered.
 *
 * INSTALL (once)
 *  1. In Tally, open each booking form (EN and NL) → Integrations → Google Sheets → Connect,
 *     with the Google account the emails should come from. Choose the same spreadsheet for both
 *     if Tally lets you; if it makes two files, paste the second file's link in CONFIG.otherSheets.
 *  2. Open the spreadsheet → Extensions → Apps Script. Delete what is there, paste this whole file,
 *     save (the disk icon).
 *  3. At the top, choose the function `testMail` and press Run. Google asks for permission the first
 *     time: allow it. You receive the English and Dutch email in your own inbox, as a preview.
 *  4. If the sheet already holds test bookings, run `markExistingAsSent` so they get no email.
 *  5. Run `setup`. From now on the script checks for new bookings every few minutes, by itself.
 *
 * To change a text, edit MAILS below and save: the next run uses it. No need to run setup again.
 */

const CONFIG = {
  fromName: 'Sabina Oulham', // the name people see as the sender
  replyTo: '', // empty: replies come back to this Gmail account; or e.g. 'sabinaoulham@gmail.com'
  everyMinutes: 5, // how often to look for new bookings: 1, 5, 10, 15 or 30
  logSheet: 'Mails sent',
  otherSheets: [], // links of other spreadsheets Tally writes to, if the two forms use two files
};

// The column titles Tally writes: the questions of both forms, and the hidden fields by name.
const COLUMNS = {
  id: ['Submission ID', 'Response ID'],
  name: ['Your name', 'Je naam'],
  email: ['Email', 'E-mail'],
  plan: ['plan'],
  lang: ['lang'],
  call: ['Have we already had the free 20-minute call?', 'Hebben we het gratis gesprek van 20 minuten al gehad?'],
};

// ⚠️ The emails: texts written by us, for Sabina to read and change in her own words.
// m.name = first name, m.plan = the trajectory (may be empty), m.hadCall = true / false
const MAILS = {
  en: {
    subject: (m) => (m.plan ? `${m.plan} · ReflectionTalks` : 'Your message · ReflectionTalks'),
    body: (m) =>
      [
        m.name ? `Dear ${m.name},` : 'Hello,',
        '',
        m.plan
          ? `Thank you for choosing ${m.plan}. Your message has arrived, and I will read it with care.`
          : 'Thank you for your message. It has arrived, and I will read it with care.',
        '',
        m.hadCall
          ? 'It was lovely to meet you in our free call, and I am happy you are taking this next step.'
          : 'If you would like to meet me first, we can start with a free 20-minute call. Just let me know in your reply.',
        '',
        'In the coming days I will write to you personally, so we can choose the moments for our sessions together and I can share the practical details.',
        '',
        'If anything comes up in the meantime, simply reply to this email.',
        '',
        'Warmly,',
        'Sabina',
        'ReflectionTalks',
      ].join('\n'),
  },
  nl: {
    subject: (m) => (m.plan ? `${m.plan} · ReflectionTalks` : 'Je bericht · ReflectionTalks'),
    body: (m) =>
      [
        m.name ? `Lieve ${m.name},` : 'Hallo,',
        '',
        m.plan
          ? `Dank je wel dat je hebt gekozen voor ${m.plan}. Je bericht is aangekomen, en ik lees het met aandacht.`
          : 'Dank je wel voor je bericht. Het is aangekomen, en ik lees het met aandacht.',
        '',
        m.hadCall
          ? 'Fijn dat we elkaar al hebben gesproken in het gratis gesprek, en mooi dat je deze volgende stap zet.'
          : 'Wil je me eerst leren kennen? Dan beginnen we met een gratis gesprek van 20 minuten. Laat het me gewoon weten in je antwoord.',
        '',
        'In de komende dagen schrijf ik je persoonlijk, zodat we samen de momenten voor onze sessies kiezen en ik je de praktische details kan geven.',
        '',
        'Komt er intussen iets op? Antwoord dan gewoon op deze e-mail.',
        '',
        'Warme groet,',
        'Sabina',
        'ReflectionTalks',
      ].join('\n'),
  },
};

// ---------------------------------------------------------------------------
// From here on nothing needs changing.
// ---------------------------------------------------------------------------

/** Run once: checks for new bookings every few minutes from now on. */
function setup() {
  for (const trigger of ScriptApp.getProjectTriggers()) {
    if (trigger.getHandlerFunction() === 'sendNewMails') ScriptApp.deleteTrigger(trigger)
  }
  ScriptApp.newTrigger('sendNewMails').timeBased().everyMinutes(CONFIG.everyMinutes).create()
  logSheet_()
  sendNewMails()
  console.log(`Ready: new bookings are answered every ${CONFIG.everyMinutes} minutes.`)
}

/** Sends the English and the Dutch email to yourself, to see how they look. */
function testMail() {
  const me = Session.getEffectiveUser().getEmail()
  for (const lang of ['en', 'nl']) {
    const sample = { name: 'Ana', plan: 'Three Days ~ Three Waves', hadCall: false }
    send_(me, MAILS[lang], sample, '[test] ')
  }
  console.log(`Two test emails sent to ${me}.`)
}

/** Marks every booking already in the sheet as answered, without sending anything. */
function markExistingAsSent() {
  const log = logSheet_()
  const done = sentIds_(log)
  let count = 0
  for (const row of bookings_()) {
    if (done.has(row.id)) continue
    log.appendRow([new Date(), row.id, row.email, row.name, row.plan, row.lang, 'skipped: before install'])
    count++
  }
  console.log(`${count} existing bookings marked, no email sent.`)
}

/** What the timer runs: one email to every new booking. */
function sendNewMails() {
  const lock = LockService.getScriptLock()
  if (!lock.tryLock(30 * 1000)) return // the previous run is still busy
  try {
    const log = logSheet_()
    const done = sentIds_(log)
    for (const row of bookings_()) {
      if (done.has(row.id)) continue
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) {
        log.appendRow([new Date(), row.id, row.email, row.name, row.plan, row.lang, 'skipped: no valid email'])
        continue
      }
      if (MailApp.getRemainingDailyQuota() < 1) {
        console.warn('Daily Gmail limit reached: the rest go out on the next run tomorrow.')
        return
      }
      send_(row.email, MAILS[row.lang], row)
      log.appendRow([new Date(), row.id, row.email, row.name, row.plan, row.lang, 'sent'])
      done.add(row.id)
    }
  } finally {
    lock.releaseLock()
  }
}

function send_(to, mail, m, prefix = '') {
  const options = { name: CONFIG.fromName }
  if (CONFIG.replyTo) options.replyTo = CONFIG.replyTo
  MailApp.sendEmail(to, prefix + mail.subject(m), mail.body(m), options)
}

// Every booking in every tab Tally writes to, as { id, email, name, plan, lang, hadCall }.
function bookings_() {
  const files = [SpreadsheetApp.getActiveSpreadsheet(), ...CONFIG.otherSheets.map((url) => SpreadsheetApp.openByUrl(url))]
  const rows = []
  for (const file of files) {
    for (const sheet of file.getSheets()) {
      if (sheet.getName() === CONFIG.logSheet) continue
      const values = sheet.getDataRange().getValues()
      if (values.length < 2) continue
      const col = columns_(values[0])
      if (col.email < 0) continue // not a Tally tab
      if (col.id < 0) {
        console.warn(`Tab “${sheet.getName()}” has emails but no “Submission ID” column: add its name to COLUMNS.id.`)
        continue
      }
      for (const r of values.slice(1)) {
        const id = String(r[col.id]).trim()
        if (!id) continue
        const lang = cell_(r, col.lang).toLowerCase() === 'nl' || col.dutch ? 'nl' : 'en'
        rows.push({
          id,
          email: cell_(r, col.email),
          name: firstName_(cell_(r, col.name)),
          plan: cell_(r, col.plan),
          lang,
          hadCall: /^(yes|ja)$/i.test(cell_(r, col.call)),
        })
      }
    }
  }
  return rows
}

// Where each column sits in a header row (-1 when missing), and whether it is the Dutch form.
function columns_(header) {
  const titles = header.map((h) => String(h).trim().toLowerCase())
  const find = (names) => titles.findIndex((t) => names.some((n) => n.toLowerCase() === t))
  const col = {}
  for (const key of Object.keys(COLUMNS)) col[key] = find(COLUMNS[key])
  col.dutch = titles.includes('je naam')
  return col
}

function cell_(row, index) {
  return index < 0 ? '' : String(row[index]).trim()
}

// “ana maria popescu” → “Ana”
function firstName_(full) {
  const first = full.split(/\s+/)[0] || ''
  return first.charAt(0).toUpperCase() + first.slice(1)
}

function logSheet_() {
  const file = SpreadsheetApp.getActiveSpreadsheet()
  let log = file.getSheetByName(CONFIG.logSheet)
  if (!log) {
    log = file.insertSheet(CONFIG.logSheet)
    log.appendRow(['When', 'Submission ID', 'Email', 'Name', 'Plan', 'Language', 'Status'])
    log.setFrozenRows(1)
  }
  return log
}

function sentIds_(log) {
  const values = log.getDataRange().getValues().slice(1)
  return new Set(values.map((r) => String(r[1]).trim()).filter(Boolean))
}
