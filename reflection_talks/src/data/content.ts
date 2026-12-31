// ---------------------------------------------------------------------------
// CONȚINUTUL SITE-ULUI — prețurile, linkurile și imaginile, comune pentru ambele limbi.
// Textele sunt în en.ts (engleză, limba principală) și nl.ts (olandeză).
// Aici se pun laolaltă cu limba paginii deschise, așa că nu e nevoie să atingi vreo componentă.
// ---------------------------------------------------------------------------

import { lang, type Lang } from '../lib/lang'
import { en, type Text } from './en'
import { nl } from './nl'

export const texts: Record<'en' | 'nl', Text> = { en, nl }
const t = texts[lang]

// Imaginile sunt în public/images/ (WebP, redimensionate pentru ecrane retina).
// BASE_URL include prefixul de pe GitHub Pages (/ReflectionTalks/); local e '/'.
const ASSETS = `${import.meta.env.BASE_URL}images/`

// Peisajul din spatele primului ecran de pe Home și al panoului de rezervare Destiny.
// Fotografie de pe Unsplash (Unsplash License: gratuită, uz comercial, fără mențiune obligatorie):
// https://unsplash.com/photos/Rc2Xn68dCJQ
export const landscape = {
  src: `${ASSETS}landscape-river.webp`, // 2400 px
  small: `${ASSETS}landscape-river-1200.webp`, // telefoane
  alt: t.alt.landscape,
  focus: '50% 62%', // pe ecran lat: râul și soarele la orizont
  mobileFocus: '44% 60%', // pe telefon poza e tăiată înalt: pârâul rămâne la mijloc
}

// focus = punctul din poză care rămâne în centrul cadrului (object-position),
// zoom = cât de mult mărim poza în cadru (decupajul din Canva).
export type Photo = { src: string; alt: string; focus?: string; zoom?: number }

// Pozele Sabinei sunt dreptunghiulare și decupate strâns pe față, ca pe site-ul Canva.
export const images = {
  welcome: { src: `${ASSETS}hero.webp`, alt: t.alt.welcome, focus: '32% 56%', zoom: 2.5 },
  banner: { src: `${ASSETS}portrait-smile.webp`, alt: t.alt.banner, focus: '46% 50%', zoom: 1.35 },
  gifts: { src: `${ASSETS}podcast.webp`, alt: t.alt.gifts, focus: '56% 52%', zoom: 1.45 },
  destiny: { src: `${ASSETS}destiny.webp`, alt: t.alt.destiny, focus: '53% 68%', zoom: 1.6 },
  community: { src: `${ASSETS}community.webp`, alt: t.alt.community, focus: '30% 40%', zoom: 2 },
  podcast: { src: `${ASSETS}hero.webp`, alt: t.alt.podcast, focus: '38% 60%', zoom: 1.6 },
  contact: { src: `${ASSETS}contact.webp`, alt: t.alt.contact, focus: '18% 54%', zoom: 1.4 },
  signature: `${ASSETS}signature.png`,
  family: [
    { src: `${ASSETS}family-1.webp`, alt: t.alt.family[0], focus: '50% 30%' },
    { src: `${ASSETS}family-2.webp`, alt: t.alt.family[1], focus: '42% 35%' },
    { src: `${ASSETS}family-3.webp`, alt: t.alt.family[2], focus: '67% 22%' },
    { src: `${ASSETS}family-4.webp`, alt: t.alt.family[3], focus: '45% 35%' },
    { src: `${ASSETS}family-5.webp`, alt: t.alt.family[4], focus: '55% 45%' },
  ] satisfies Photo[],
} satisfies Record<string, Photo | Photo[] | string>

export const brand = {
  name: 'ReflectionTalks',
  person: 'Sabina Oulham',
  quote: t.quote,
}

export const contact = {
  bookingEmail: 'talkswithreflection@gmail.com',
  personalEmail: 'sabinaoulham@gmail.com',
  instagram: 'https://www.instagram.com/sabinaoulham',
  instagramHandle: '@sabinaoulham',
}

export const mailto = (email: string, subject: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}`

// Emailurile pe care le oferă fereastra de programare cât timp un calendar sau un formular lipsește.
// Calendarul pentru apelul gratuit e mai jos, în booking.cal.
export const links = {
  checkIn: mailto(contact.bookingEmail, t.mail.checkIn),
  destiny: mailto(contact.bookingEmail, t.mail.destiny),
  newsletter: mailto(contact.personalEmail, t.mail.newsletter),
  team: mailto(contact.personalEmail, t.mail.team),
}

// Programările se deschid într-o fereastră peste pagină, fără să pleci de pe site.
// ⚠️ Când Sabina are cont, aici se pun linkurile ei de Cal.com și ID-urile formularelor Tally
// (ID-ul e partea de la final din tally.so/r/XXXX). Cât timp sunt goale, fereastra oferă email-ul.
// La Tally și la Cal.com e câte un formular / eveniment pentru fiecare limbă.
// Fiecare formular Tally primește pe ascuns două câmpuri (Hidden fields, cu exact aceste nume):
//   plan — trajectoria aleasă (numele în engleză, la fel în ambele limbi), lang — en sau nl.
export const booking = {
  // Apelul gratuit de 20 de minute, pe Cal.com: partea de după cal.com/ din linkul evenimentului.
  // ⚠️ Acum sunt evenimentele din contul de test al lui Andrei (calendarul lui, ora României).
  // Când Sabina are contul ei, se pun aici linkurile ei: câte un eveniment pe limbă, cu limba setată în Cal.com.
  cal: { en: 'andrei-ochian-ubwfal/free-call', nl: 'andrei-ochian-ubwfal/gratis-gesprek' },
  tally: {
    destiny: { en: '5X2RGd', nl: 'dbPrDA' }, // înscrierea la Your Next Destiny
    gifts: { en: 'PR0xOx', nl: 'Eq0RW2' }, // rezervarea unei trajectorii 1:1
  } satisfies Record<string, Record<Lang, string>>,
}

// Newsletterul: același câmp de email în subsol (pe fiecare pagină), la finalul scrisorii de pe Story și pe Podcast.
// ⚠️ Când Sabina alege serviciul (de ex. MailerLite), aici se pune adresa formularului lui și abonarea merge direct.
// Cât timp e gol, „Sign up” deschide un email către ea, cu adresa completată, ca cererea să ajungă totuși.
export const newsletter = {
  action: '',
  ...t.newsletter,
  body: t.mail.newsletterBody,
}

// Cuvintele mici care se repetă pe toate paginile (butoane, meniu, subsol), titlurile din tab.
export const ui = t.ui
export const meta = t.meta

// Pagini mai puțin importante: doar în subsol și pe hartă.
export const moreNav = [
  { to: '/podcast', label: t.pages.podcast },
  { to: '/contact', label: t.pages.contact },
]

// ---------------------------------------------------------------------------
// RÂUL — opririle de pe drum (Home, harta-meniu și „Next on the river”)
// ---------------------------------------------------------------------------

export type Stop = { key: string; to: string; title: string; line: string; meta: string; cta: string; image: Photo }

export const river: Stop[] = [
  { key: 'story', to: '/story', ...t.river.story, image: images.banner },
  { key: 'gifts', to: '/gifts', ...t.river.gifts, image: images.gifts },
  { key: 'destiny', to: '/destiny', ...t.river.destiny, image: images.destiny },
  { key: 'community', to: '/community', ...t.river.community, image: images.community },
]

export const welcome = t.welcome
export const lifepath = t.lifepath

// ---------------------------------------------------------------------------
// MY GIFTS TO YOU — prețurile în euro, în ordinea trajectoriilor din en.ts / nl.ts
// ---------------------------------------------------------------------------

const PLANS: { price: number; launchPrice: number; featured?: boolean }[] = [
  { price: 110, launchPrice: 85 },
  { price: 250, launchPrice: 150, featured: true },
  { price: 1250, launchPrice: 555 },
]

export const gifts = {
  ...t.gifts,
  trajectories: t.gifts.trajectories.map((text, i) => ({ ...text, featured: false, ...PLANS[i] })),
}

// ---------------------------------------------------------------------------
// YOUR NEXT DESTINY PROGRAM
// ---------------------------------------------------------------------------

export const destiny = {
  ...t.destiny,
  seats: 8,
  price: 450, // ⚠️ prețul fără reducerea early-bird (care a expirat pe 1 decembrie)
}

export const community = t.community
export const podcast = t.podcast
export const contactPage = t.contact
