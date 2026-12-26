// ---------------------------------------------------------------------------
// TEXTELE ÎN OLANDEZĂ — a doua limbă, la adresele care încep cu /nl/.
//
// ⚠️ TOT ce e aici e traducerea noastră, nu textul Sabinei. Înainte să ajungă la clienți,
// trebuie citit de ea sau de un vorbitor nativ: vocea ei e personală, iar un olandez simte
// imediat o frază care nu sună natural.
//
// Alegeri de verificat cu Sabina:
// ⚠️ ton: „je/jij” (informal), ca vocea caldă din engleză;
// ⚠️ numele programelor rămân în engleză (Your Next Destiny, The ONE Talk, Three Days ~ Three Waves,
//    Your Lifepath YOUR Gift, ReflectionTalks, PodcastTalks, MasterTalks, ReflectionFriends);
// ⚠️ „Gifts” = „Geschenken” când e vorba de ce oferă ea, „Gaven” când e vorba de talentele omului;
// ⚠️ termenii ei cu majusculă: Zelf, Levenspad, Levenswerk, Hier en Nu, Reflectie, Bestemming;
// ⚠️ titlurile episoadelor de podcast: dacă podcastul e în engleză, titlurile rămân în engleză.
//
// Structura e aceeași ca în en.ts; `npm run build` spune dacă lipsește ceva.
// ---------------------------------------------------------------------------

import type { Text } from './en'

export const nl: Text = {
  meta: {
    titles: {
      '/': 'ReflectionTalks — Keer terug naar je natuurlijke Zelf',
      '/gifts': 'Mijn Geschenken aan jou — ReflectionTalks',
      '/destiny': 'Programma Your Next Destiny — ReflectionTalks',
      '/community': 'Onze Community — ReflectionTalks',
      '/story': 'Mijn verhaal — ReflectionTalks',
      '/podcast': 'Mijn PodcastTalks — ReflectionTalks',
      '/contact': 'Contact — ReflectionTalks',
    },
    description:
      'ReflectionTalks van Sabina Oulham — ontdek innerlijke rust en zelfkennis. 1-op-1-begeleiding, het programma Your Next Destiny en een besloten community.',
  },

  alt: {
    welcome: 'Portret van Sabina Oulham',
    banner: 'Sabina Oulham lacht, met haar hand in haar haar',
    gifts: 'Sabina Oulham lacht, met haar hand bij haar voorhoofd',
    destiny: 'Sabina Oulham blaast een kus',
    community: 'Portret van dichtbij van Sabina Oulham',
    podcast: 'Sabina Oulham, host van de podcast',
    contact: 'Sabina Oulham kijkt in de camera',
    landscape: 'Een riviervallei bij zonsondergang',
    family: [
      'Een familiemoment: lachend in het gras, met de laptop op schoot',
      'Een van Sabina’s kinderen, van opzij',
      'Een van Sabina’s kinderen, lachend buiten',
      'Een van Sabina’s kinderen in een donkere jas',
      'Sabina’s kinderen samen, met het vredesteken',
    ],
  },

  quote: 'Eén blik in een eerlijke Reflectie is genoeg om de Poort naar ons natuurlijke Zelf te openen.',

  mail: {
    checkIn: 'Gratis kennismakingsgesprek',
    destiny: 'Programma Your Next Destiny',
    newsletter: 'Aanmelding maandelijkse nieuwsbrief',
    newsletterBody: (email: string) => `Wil je ${email} toevoegen aan de maandelijkse nieuwsbrief?`,
    team: 'Vraag voor het ReflectionTalks-team',
  },

  ui: {
    bookCall: 'Plan een gratis gesprek',
    bookCallLong: 'Plan een gratis gesprek van 20 min',
    home: 'startpagina',
    theRiver: 'De rivier',
    close: 'Sluiten',
    language: 'Taal',
    mapLabel: 'De rivier: alle pagina’s',
    pages: 'Pagina’s',
    youAreHere: 'Je bent hier',
    beginning: { title: 'Het begin', line: 'Keer terug naar je natuurlijke Zelf.', meta: 'Home' },
    footer: {
      quote: 'Keer terug naar je natuurlijke Zelf.',
      more: 'Meer',
      moreLabel: 'Meer pagina’s',
      stay: 'Blijf verbonden',
      bottom: 'Voor altijd verbonden ♡',
    },
    next: {
      label: 'Verder langs de rivier',
      backLabel: 'Terug naar het begin',
      backTitle: 'Keer terug naar je natuurlijke Zelf',
    },
    checkIn: {
      title: 'Weet je niet waar je moet beginnen?',
      text: 'Plan een gratis kennismakingsgesprek van 20 minuten. We leren elkaar kennen, verkennen waar je nu staat en vinden wat het beste bij je past.',
    },
    booking: {
      callTitle: 'Je gratis gesprek van 20 minuten',
      callText: 'Twintig minuten, gratis, alleen wij tweeën.',
      destinyTitle: 'Reserveer je plek',
      destinyText: (seats: number) => `Your Next Destiny · een kleine groep van ${seats} mensen.`,
      giftsText: 'Een van mijn 1-op-1-trajecten. Vertel me iets over jezelf, dan kiezen we samen een moment.',
      soon: 'Online boeken kan binnenkort. Stuur tot die tijd een korte e-mail, dan vinden we samen een moment.',
      email: 'Stuur een e-mail',
      instagram: 'Of een bericht op Instagram',
      // ⚠️ nieuwe tekst, door Sabina te controleren
      sentTitle: (name: string) => (name ? `Dank je, ${name}.` : 'Dank je.'),
      sentText: 'Je bericht is bij mij. Ik lees ze allemaal zelf, en ik schrijf je snel per e-mail, zodat we samen een moment kiezen.',
      bookedText: 'Je gesprek staat gepland. De tijd en de videolink vind je in je e-mail.',
    },
    invite: { question: 'Liever in het Nederlands?', action: 'Nederlands', close: 'Sluiten' },
  },

  newsletter: {
    title: 'Maandelijkse nieuwsbrief',
    text: 'Blijf op de hoogte van de Maandthema’s, de PodcastTalks en de Geschenken die ik de wereld in stuur.',
    storyNote:
      'Wil je in contact blijven? Eén keer per maand deel ik het Maandthema, de PodcastTalks en de Geschenken die ik de wereld in stuur.',
    podcastNote: 'Hoor de nieuwe afleveringen als eerste.',
    pending: 'Bijna klaar: verstuur de e-mail die net is geopend, en je staat op de lijst.',
    field: 'Je e-mailadres',
    button: 'Aanmelden',
  },

  pages: {
    podcast: 'PodcastTalks',
    contact: 'Contact',
  },

  river: {
    story: {
      title: 'Mijn verhaal',
      line: 'Mijn Levenspad, gevormd rond drie pijlers: Vrouw, Moederschap en Creativiteit.',
      meta: 'Drie pijlers',
      cta: 'Lees mijn verhaal',
    },
    gifts: {
      title: 'Mijn Geschenken aan jou',
      line: 'Persoonlijke trajecten — van één gesprek tot negen weken zij aan zij.',
      meta: '1-op-1-sessies',
      cta: 'Bekijk mijn geschenken',
    },
    destiny: {
      title: 'Your Next Destiny',
      line: 'Breng je toekomstige verlangens en dromen naar het Hier en Nu.',
      meta: 'Kleine groep · 8 plekken',
      cta: 'Ontdek het programma',
    },
    community: {
      title: 'Onze Community',
      line: 'MasterTalks, live Q&A en dagelijkse inspiratie met gelijkgestemden.',
      meta: 'Gratis · op uitnodiging',
      cta: 'Zo doe je mee',
    },
  },

  welcome: {
    heroTitle: { start: 'Keer terug naar je ', accent: 'natuurlijke Zelf' },
    heroLead: 'Een plek om je innerlijke rust en vrede te ervaren en te verdiepen.',
    stepInside: 'Stap binnen',
    questionsLabel: 'Drie vragen om mee te beginnen',
    questions: [
      'Wat als je Bestemming geen plek ergens in de toekomst is?',
      'Wat als je je toekomstige verlangens en dromen naar het Hier en Nu kon brengen?',
      'Wat als je je Leven meteen ten volle kon leven, tot je hoogste potentieel?',
    ],
    answer: ['Het is als een natuurlijke aantrekkingskracht, terug naar je Zelf.', 'Het gevoel weer Thuis te zijn, Levend en Vrij.'],
    answerNote: 'Je bent er klaar voor. Zeker weten! Ik zie je binnen.',
    expectTitle: 'Wat je mag verwachten',
    ways: ['Directheid', 'Eerlijkheid', 'Helderheid', 'Humor'],
    waysLine:
      'terwijl we de lagen afpellen en ontrafelen om je ware Zelf bloot te leggen, zo soepel en direct mogelijk.',
    readStory: 'Lees mijn verhaal',
    stopsTitle: 'Waar wil je beginnen?',
    stopsLead: 'Volg de rivier, en stop waar je je naartoe getrokken voelt.',
    firstStepTitle: 'Je eerste stap',
    firstStepLead: 'Een gratis gesprek van 20 minuten met Sabina.',
    firstSteps: ['We leren elkaar kennen.', 'We verkennen waar je nu staat.', 'We vinden wat het beste bij je past.'],
  },

  lifepath: {
    title: 'Mijn Levenspad',
    greeting: 'Hé lieve ♡ vrienden,',
    intro:
      'Ik deel graag iets over mijn persoonlijke Levenspad, de gebieden waarin ik ben gegroeid en me heb ontwikkeld, en hoe dit me bij mijn Levenswerk bracht. Mijn Levenspad is vooral gevormd rond drie pijlers.',
    pillars: [
      {
        number: 'I',
        title: 'Vrouw',
        text: [
          'De eerste is Vrouw-zijn — ontdekken wat het überhaupt betekent om vrouw te zijn, en haar intuïtie volgen ondanks het contrast dat in de samenleving verankerd zit. Ja, ik was en deed vaak anders.',
          'En toch handelde ik meestal ook vanuit angst, geconfronteerd met mijn overlevingsmechanismen, waarin controleren en te hard mijn best doen de oplossing leken, in plaats van gewoon te voelen en mijn zenuwstelsel tot rust te brengen. Dat weerspiegelde zich sterk in het soort relaties dat ik aantrok.',
        ],
      },
      {
        number: 'II',
        title: 'Moederschap',
        text: [
          'Mijn tweede pijler staat volledig in het teken van het Moederschap. Toen ik moeder werd, versnelde mijn reis enorm. Ik werd me scherper bewust van mijn gedrag. Ik besloot er helemaal voor te gaan — en hield ondertussen alle lijnen van verantwoordelijkheid tegelijk vast.',
          'Een ondoenlijke klus, die uiteindelijk leidde tot preciezere keuzes en een hoger niveau van zelfzorg. In het diepe besef dat dit de nodige gevolgen zou hebben, vooral voor wie het dichtst bij me stond.',
          'In 2018 kreeg ik mijn roep naar het Duister, ook wel het herstel van de verbinding met mijn Innerlijke Vrouwelijke Wijsheid — zonder te weten dat ik zwanger was van mijn vijfde kind, en toch duidelijk door hem geïnformeerd. Vanaf toen volgde ik scherper dan ooit en stapte ik in mijn Missie: de roep om de Mensheid te ondersteunen.',
        ],
      },
      {
        number: 'III',
        title: 'Creativiteit',
        text: [
          'De laatste jaren ligt mijn focus steeds sterker op de leer van het Directe Pad van Ontwaken. Leren en herinneren wat het betekent om Mij te zijn, hoe ik mezelf blijf openen en bevrijden, en me zo goed als ik kan afstem op de Hogere Intelligentie, zogezegd.',
          'En daar komt mijn derde pijler om de hoek kijken: Creativiteit ten volle inzetten. Ik zing graag, maak liedjes in het moment, begeleid familieconcerten, inspireer en ondersteun groepen mensen — en ben creatief in het oplossen van allerlei dingen. Jep, dat ben ik!',
        ],
      },
    ],
    closingTitle: 'Zoals het bedoeld is',
    closing: [
      'Ik hoop dat ik je met mijn ervaring tot nu toe heb kunnen inspireren. Ik kijk uit naar wat komt, en naar het moment dat ik Jou mag ondersteunen om het leven soepeler, relaxter en zo Liefdevol mogelijk te maken.',
      'Zoals het bedoeld is.',
    ],
    signOff: 'Veel liefs,',
    ps: 'P.S.',
  },

  gifts: {
    title: 'Mijn Geschenken aan jou',
    lead: 'Een van de kostbaarste geschenken die we onszelf in het leven kunnen geven, is al onze aandacht naar binnen brengen, met iemand aan je zijde die je in de ‘juiste’ richting ondersteunt.',
    body: [
      'Mijn begeleiding is erop gericht om samen met jou je hoogste en stralendste pad te vinden: het pad dat je het meest dient.',
      'Je mag directheid, eerlijkheid, helderheid en veel humor verwachten, terwijl we de lagen afpellen en ontrafelen om je ware Zelf zo soepel en direct mogelijk bloot te leggen.',
    ],
    seeTrajectories: 'Bekijk de drie trajecten',
    trajectoriesTitle: 'Drie trajecten',
    trajectoriesIntro:
      'Drie soorten trajecten — elk op zich heel krachtig, maar verschillend in aanpak en duur. Kies het traject waarmee je je het meest verbonden voelt. Twijfel je? Plan dan eerst het gratis kennismakingsgesprek en kies daarna wat het beste bij je past.',
    trajectories: [
      {
        title: 'The ONE Talk',
        duration: '1 sessie · 1,5 uur',
        text: 'Je deelt vooraf je wens of thema. Tijdens de sessie stem ik me af op waar je staat, en duiken we in wat aangeraakt wil worden. Heel behulpzaam als je je ‘vast’ voelt of direct een reflectie op een situatie nodig hebt. Daarna ontvang je de opname, en ronden we af per e-mail om de ‘gouden inzichten’ eruit te halen.',
        includes: [
          'Eén sessie van 1,5 uur',
          'Opname van de sessie',
          'Afronding per e-mail',
          'Uitnodiging voor de besloten ReflectionTalks-community',
        ],
      },
      {
        title: 'Three Days ~ Three Waves',
        duration: '3 sessies · elk 1,5 uur',
        text: 'Drie momenten achter elkaar waarin we specifieke thema’s of patronen die jij inbrengt ontrafelen — drie krachtige, reinigende golven. Na de eerste twee sessies krijg je een heldere boodschap om mee te werken, terwijl we toewerken naar de laatste. Verwacht een grote helderheid die je leven ten goede verandert.',
        includes: [
          'Drie sessies van 1,5 uur',
          'Oefeningen en opdrachten',
          'Opnames van de sessies',
          'Uitnodiging voor de besloten ReflectionTalks-community',
        ],
      },
      {
        title: 'Your Lifepath, YOUR Gift',
        duration: '9 weken · 9 sessies',
        text: 'Voor een diepere, fundamentele transformatie. Negen weken lang loop ik naast je, met check-ins op het moment zelf tussen de sessies door. Je dagelijkse basis wordt helemaal opgeschoond. Dit vraagt toewijding en moed — en zodra je het ritme vindt, gaat je levenspad je enorm ondersteunen.',
        includes: [
          'Negen sessies van een uur',
          'Volledige ondersteuning tussen de sessies door',
          'Oefeningen en opdrachten',
          'Opnames van de sessies',
          'Uitnodiging voor de besloten ReflectionTalks-community',
        ],
      },
    ],
    launchOffer: (percent: number) => `Introductieaanbod −${percent}%`,
    bookNow: 'Boek nu',
    forWhomTitle: 'Voor wie',
    forWhom:
      'Voor de eeuwige beginner én de gevorderde beoefenaar. Voor iedereen die de roep voelt, bereid is er helemaal voor te gaan en openstaat om nieuwe lagen in zichzelf te ervaren.',
    exploreTitle: 'Wat we kunnen verkennen',
    topicsIntro:
      'De rode draad is het herkennen van het Zelf. Vanuit dat middelpunt maken we helder welke thema’s van jou zijn, en wat jouw Gaven zijn waar de wereld op wacht.',
    topicsTitle: 'Thema’s',
    topics: [
      'Intuïtief en emotioneel bewustzijn',
      'Familie- en voorouderpatronen ontrafelen',
      'Natuurlijk ouderschap',
      'Integriteit',
      'Bewustzijn van triggers',
      'Emotionele volwassenheid',
      'Heldere en verbonden communicatie',
      'Waarachtig en eerlijk leven',
      'Regulatie van het zenuwstelsel',
      // ⚠️ medische termen: de Nederlandse naam en de formulering van Sabina laten bevestigen
      'Lichamelijk bewustzijn — vanuit de Germaanse Geneeskunde',
      'Directe heling / gedachten oplossen',
      'Innerlijke autoriteit',
      'Je hoogste enthousiasme volgen',
    ],
    formsTitle: 'Hoe we werken',
    forms: [
      'Dialoog',
      'Bewustzijnsoefeningen, training in mentale helderheid',
      'Triggers oplossen',
      'Ademhalingsoefeningen',
      'Technieken om de geest te herkaderen en te herprogrammeren, zoals EFT',
      'Geleide meditaties',
    ],
    checkInTitle: { start: 'Het gratis gesprek van ', keep: '20 minuten', end: '' },
    checkIn:
      'In dit gesprek van 20 minuten leren we elkaar kennen. We verkennen waar je nu staat, en welke mogelijkheid het beste bij je past als je met mij aan boord wilt stappen.',
  },

  destiny: {
    title: 'Your Next Destiny',
    questions: [
      'Wat als je Bestemming geen plek ergens in de toekomst is?',
      'Wat als je je toekomstige verlangens en dromen naar het Hier en Nu kon brengen?',
    ],
    subtitle: 'Een programma om je hoogste potentieel te realiseren, uit te breiden en ernaar te leven.',
    reserve: 'Reserveer je plek',
    talkFirst: 'Eerst even samen praten',
    callFirst: 'Eerst een gratis gesprek',
    facts: { group: 'Kleine groep', sessions: 'Wekelijkse groepssessies', next: 'Volgende groep', price: 'Je investering' },
    seatsLabel: (n: number) => `${n} plekken`,
    gainTitle: 'Wat het je brengt',
    expect: [
      { icon: 'eye', text: 'Helderheid over je toekomstvisie' },
      { icon: 'expand', text: 'Handvatten om je Expansie te dragen' },
      { icon: 'compass', text: 'Begeleiding om te navigeren vanuit je hogere potentieel' },
      { icon: 'crown', text: 'Volledig eigenaarschap over je Leven' },
      { icon: 'heart', text: 'Bewustzijn op het hoogste niveau' },
      { icon: 'lotus', text: 'Je kleine ‘persoonlijke’ zelf loslaten' },
      { icon: 'star', text: 'Leef het elke dag — in elk aspect' },
    ],
    howTitle: 'Hoe het werkt',
    lead: 'Your Next Destiny is een programma dat je rechtstreeks naar je hoogst beschikbare potentieel leidt. In zes weken doorloop je de fases om je innerlijke processen opnieuw te ordenen — en te beseffen dat de Toekomst Nu is, en alleen Nu.',
    motto: 'Geen terugval meer. Eenvoudig. Vreugdevol. Helder. Direct.',
    formatTitle: 'Hoe het eruitziet',
    format: [
      'Zes weken, met zes wekelijkse groepssessies',
      'Onbeperkte coaching door het ReflectionTalks-team',
      'Reflecties, activaties, oefeningen en opdrachten',
      'Besloten groepsruimte',
      'ReflectionFriends',
    ],
    whoTitle: 'Voor wie het is',
    forWhom: 'Voor wie klaar is voor deze zachte — en krachtigste — sprong ooit.',
    room: (seats: number, next: string) => `Er is plek voor ${seats} mensen. ${next}.`,
    duration: '6 weken',
    nextGroup: 'Data volgen snel',
  },

  community: {
    title: 'Onze Community',
    lead: 'De kracht van een gelijkgestemde community is ongelooflijk. Het zit in ons wezen om ons met anderen te verbinden.',
    motto: 'We voelen het. We weten het. We hebben het gewoon nodig.',
    access: 'Gratis · op persoonlijke uitnodiging',
    powerTitle: 'De kracht zit in de Reflectie',
    body: [
      'Als we bewust allemaal hetzelfde willen, voor onszelf en voor de ander, begint er iets magisch te gebeuren — in een behoorlijk versneld tempo, als we dat willen. Er komt meer Intelligentie door wanneer we scherp gericht zijn op Integriteit, en belichaming gaat direct wanneer we elkaar aanspreken op wat we afspreken.',
      'In onze Maandelijkse Community komen we samen, sluiten we nieuwe vriendschappen, en respecteren, dragen en steunen we elkaar. Bovenal moedigen we elkaar aan om in die hogere versie van onszelf te stappen. Wat jij niet ziet, spiegelen anderen je terug. In de Reflectie schuilt de ware kracht. Gebruik haar wijs!',
    ],
    insideTitle: 'Wat je krijgt',
    themeNote:
      'Elke maand draait om een specifiek thema — ons focuspunt, dat we activeren en verdiepen terwijl we verschillende invalshoeken en perspectieven verkennen.',
    includes: [
      'MasterTalk rond het thema',
      'Live Q&A-sessie',
      'Onbeperkte coaching in de Community Space',
      'Oefeningen en opdrachten',
      'Dagelijkse inspiratie en activaties',
      'Community Space met gelijkgestemden',
      'Extra korting op persoonlijke coaching',
    ],
    joinTitle: 'Zo doe je mee',
    join: [
      'Plan een gratis gesprek van 20 minuten, of een van mijn 1-op-1-trajecten.',
      'We ontmoeten elkaar, en als het voor ons allebei goed voelt, nodig ik je persoonlijk uit.',
    ],
  },

  podcast: {
    title: 'Mijn PodcastTalks',
    lead: 'In natuurlijke menselijke ervaringen zit alles.',
    body: [
      'In ons dagelijks leven ontmoeten we onszelf en gaan we de uitdagingen aan.',
      'In onze gedeelde, ware verhalen herkennen we elkaar, tillen we elkaar op en bloeien we gewoon.',
      'In onze verbinding met elkaar worden we onstuitbaar.',
    ],
    orFollow: (handle: string) => `Of volg ${handle}`,
    soonTitle: 'Binnenkort',
    soonLead: 'De eerste afleveringen zijn onderweg.',
    soonTag: 'Binnenkort',
    episodes: [
      {
        number: 1,
        title: 'Wat betekent het om ‘gedragen’ te worden door het leven?',
        subtitle: 'De collectieve wond van ‘te hard je best doen’',
      },
      { number: 2, title: 'De kracht van ontvangen', subtitle: 'De verborgen kracht van ons vrouwelijke aspect' },
      { number: 3, title: 'Het geschenk van een fysieke katalysator', subtitle: 'De waarheid achter ziektes' },
    ],
  },

  contact: {
    title: 'Fijn dat je er bent',
    hook: 'Liefs, en hopelijk tot snel!',
    lead: 'Voor altijd verbonden.',
    instagramText: 'Voor extra inspiratie en contact: volg me op Instagram.',
    follow: (handle: string) => `Volg ${handle}`,
    newsletterTitle: 'Nieuwsbrief',
    teamTitle: 'Mail het team',
    teamText: 'Voor PodcastTalks-verzoeken, spreken op evenementen, of andere verzoeken en vragen.',
  },
}
