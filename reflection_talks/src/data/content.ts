// ---------------------------------------------------------------------------
// CONȚINUTUL SITE-ULUI — toate textele, prețurile, linkurile și imaginile.
// Textele sunt preluate de pe reflectiontalks.my.canva.site (cu greșelile de
// tipar evidente corectate). Nu este nevoie să atingi vreo componentă.
// ---------------------------------------------------------------------------

import type { IconName } from '../components/Icon'

// Imaginile sunt în public/images/ (WebP, redimensionate pentru ecrane retina).
// BASE_URL include prefixul de pe GitHub Pages (/ReflectionTalks/); local e '/'.
const ASSETS = `${import.meta.env.BASE_URL}images/`

// Peisajul din spatele primului ecran de pe Home și al panoului de rezervare Destiny.
// Fotografie de pe Unsplash (Unsplash License: gratuită, uz comercial, fără mențiune obligatorie):
// https://unsplash.com/photos/Rc2Xn68dCJQ
export const landscape = {
  src: `${ASSETS}landscape-river.webp`, // 2400 px
  small: `${ASSETS}landscape-river-1200.webp`, // telefoane
  focus: '50% 62%', // pe ecran lat: râul și soarele la orizont
  mobileFocus: '44% 60%', // pe telefon poza e tăiată înalt: pârâul rămâne la mijloc
}

// focus = punctul din poză care rămâne în centrul cadrului (object-position),
// zoom = cât de mult mărim poza în cadru (decupajul din Canva).
export type Photo = { src: string; alt: string; focus?: string; zoom?: number }

// Pozele Sabinei sunt dreptunghiulare și decupate strâns pe față, ca pe site-ul Canva.
export const images = {
  welcome: {
    src: `${ASSETS}hero.webp`,
    alt: 'Portrait of Sabina Oulham',
    focus: '32% 56%',
    zoom: 2.5,
  },
  hero: {
    src: `${ASSETS}hero.webp`,
    alt: 'Portrait of Sabina Oulham',
    focus: '38% 62%',
    zoom: 1.7,
  },
  banner: {
    src: `${ASSETS}portrait-smile.webp`,
    alt: 'Sabina Oulham smiling, hand in her hair',
    focus: '46% 50%',
    zoom: 1.35,
  },
  gifts: {
    src: `${ASSETS}podcast.webp`,
    alt: 'Sabina Oulham smiling, hand raised to her forehead',
    focus: '56% 52%',
    zoom: 1.45,
  },
  destiny: {
    src: `${ASSETS}destiny.webp`,
    alt: 'Sabina Oulham blowing a kiss',
    focus: '53% 68%',
    zoom: 1.6,
  },
  community: {
    src: `${ASSETS}community.webp`,
    alt: 'Close-up portrait of Sabina Oulham',
    focus: '30% 40%',
    zoom: 2,
  },
  podcast: {
    src: `${ASSETS}hero.webp`,
    alt: 'Sabina Oulham, podcast host',
    focus: '38% 60%',
    zoom: 1.6,
  },
  contact: {
    src: `${ASSETS}contact.webp`,
    alt: 'Sabina Oulham looking into the camera',
    focus: '18% 54%',
    zoom: 1.4,
  },
  signature: `${ASSETS}signature.png`,
  family: [
    {
      src: `${ASSETS}family-1.webp`,
      alt: 'A family moment: smiling in the grass, laptop on the lap',
      focus: '50% 30%',
    },
    {
      src: `${ASSETS}family-2.webp`,
      alt: 'One of Sabina’s children in profile',
      focus: '42% 35%',
    },
    {
      src: `${ASSETS}family-3.webp`,
      alt: 'One of Sabina’s children smiling outdoors',
      focus: '67% 22%',
    },
    {
      src: `${ASSETS}family-4.webp`,
      alt: 'One of Sabina’s children in a dark jacket',
      focus: '45% 35%',
    },
    {
      src: `${ASSETS}family-5.webp`,
      alt: 'Sabina’s children together, making peace signs',
      focus: '55% 45%',
    },
  ] satisfies Photo[],
} satisfies Record<string, Photo | Photo[] | string>

export const brand = {
  name: 'ReflectionTalks',
  person: 'Sabina Oulham',
  quote: 'Just one glimpse in an honest Reflection is needed to open up the Gateway to our natural Self.',
}

export const contact = {
  bookingEmail: 'talkswithreflection@gmail.com',
  personalEmail: 'sabinaoulham@gmail.com',
  instagram: 'https://www.instagram.com/sabinaoulham',
  instagramHandle: '@sabinaoulham',
}

export const mailto = (email: string, subject: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}`

// Toate butoanele „Book a free call” folosesc links.checkIn.
// Când Sabina are cont de Calendly, aici se pune linkul ei — o singură linie pentru tot site-ul.
export const links = {
  checkIn: mailto(contact.bookingEmail, 'Free Check-in Call'),
  destiny: mailto(contact.bookingEmail, 'Your Next Destiny Program'),
  newsletter: mailto(contact.personalEmail, 'Monthly newsletter sign-up'),
  team: mailto(contact.personalEmail, 'Request for the ReflectionTalks team'),
}

// Programările se deschid într-o fereastră peste pagină, fără să pleci de pe site.
// ⚠️ Când Sabina are cont, aici se pun linkul de Calendly și ID-urile formularelor Tally
// (ID-ul e partea de la final din tally.so/r/XXXX). Cât timp sunt goale, fereastra oferă email-ul.
export const booking = {
  calendly: '', // apelul gratuit de 20 de minute, ex. 'https://calendly.com/sabina-oulham/20min'
  tally: {
    destiny: '', // înscrierea la Your Next Destiny
    gifts: '', // rezervarea unei trajectorii 1:1 (primește numele pachetului ca „plan”)
  },
}

// Newsletterul: același câmp de email în subsol (pe fiecare pagină), la finalul scrisorii de pe Story și pe Podcast.
// ⚠️ Când Sabina alege serviciul (de ex. MailerLite), aici se pune adresa formularului lui și abonarea merge direct.
// Cât timp e gol, „Sign up” deschide un email către ea, cu adresa completată, ca cererea să ajungă totuși.
export const newsletter = {
  action: '',
  title: 'Monthly newsletter',
  text: 'Stay up to date on the Monthly Themes, the PodcastTalks and the Gifts I send into the world.',
  // ⚠️ texte noi, scrise de noi: de verificat cu Sabina
  storyNote:
    'Would you like to stay in touch? Once a month I share the Monthly Theme, the PodcastTalks and the Gifts I send into the world.',
  podcastNote: 'Be the first to hear the new episodes.',
  pending: 'Almost there: send the email that just opened, and you are on the list.',
}

export const nav = [
  { to: '/gifts', label: 'My Gifts to You' },
  { to: '/destiny', label: 'Your Next Destiny' },
  { to: '/community', label: 'Community' },
  { to: '/story', label: 'My Story' },
]

// Pagini mai puțin importante: doar în subsol.
export const moreNav = [
  { to: '/podcast', label: 'PodcastTalks' },
  { to: '/contact', label: 'Get in Touch' },
]

// ---------------------------------------------------------------------------
// RÂUL — opririle de pe drum (Home, harta-meniu și „Next on the river”)
// ---------------------------------------------------------------------------

export type Stop = { key: string; to: string; title: string; line: string; meta: string; cta: string; image: Photo }

export const river: Stop[] = [
  {
    key: 'story',
    to: '/story',
    title: 'My Story',
    line: 'My Lifepath, formed around three pillars: Woman, Motherhood and Creativity.',
    meta: 'Three pillars',
    cta: 'Read my story',
    image: images.banner,
  },
  {
    key: 'gifts',
    to: '/gifts',
    title: 'My Gifts to You',
    line: 'Personal trajectories — from a single talk to nine weeks side by side.',
    // no price on the home page: it comes on the Gifts page, next to what each session includes
    meta: 'One-to-one sessions',
    cta: 'See my gifts',
    image: images.gifts,
  },
  {
    key: 'destiny',
    to: '/destiny',
    title: 'Your Next Destiny',
    line: 'Bring your future desires and dreams to the Here and Now.',
    meta: 'Small group · 8 seats',
    cta: 'Discover the program',
    image: images.destiny,
  },
  {
    key: 'community',
    to: '/community',
    title: 'Our Community',
    line: 'MasterTalks, live Q&A and daily inspiration with like-minded people.',
    meta: 'Free · by invitation',
    cta: 'How to join',
    image: images.community,
  },
]

// ---------------------------------------------------------------------------
// WELCOME
// ---------------------------------------------------------------------------

export const welcome = {
  intro: [
    'A place I created especially for you to experience and to deepen your inner calmness and peace.',
    'I believe we all desire this same ‘thing’. It’s like a natural pull back to your Self. A sense of feeling Home, Alive and Free again.',
    'I designed this place to serve you to the best of my ability. Different angles, perspectives and forms will be shared to find your perfect match in recognising and elevating your Lifepath — directly, and by bringing this Gift into the world.',
    'So, let’s do this. You are ready. For sure! See you on the inside.',
  ],
  // Întrebările lăuntrice de pe drum (Home). ⚠️ Sabina poate adăuga încă 4–5 ale ei.
  questions: [
    'What if your Destiny is not a place somewhere in the future?',
    'What if you were able to bring your future desires and dreams to the Here and Now?',
    'What if you were able to instantly live your Life to its fullest potential?',
  ],
  // Răspunsul Sabinei, după întrebări (din textul ei de bun venit).
  answer: ['It’s like a natural pull back to your Self.', 'A sense of feeling Home, Alive and Free again.'],
  // Cum lucrează Sabina, în cuvintele ei (din „My Gifts to You”).
  ways: ['Directness', 'Honesty', 'Clarity', 'Laughter'],
  // Continuarea frazei ei din „My Gifts to You”.
  waysLine: 'while we deconstruct and unravel the layers to uncover your true Self, as smoothly and instantly as possible.',
  // Primul pas, din descrierea apelului gratuit.
  firstSteps: ['We get to know each other.', 'We explore where you are at.', 'We find the perfect match for you.'],
  offers: [
    {
      to: '/gifts',
      title: 'My Gifts to You',
      text: 'Personal trajectories — from a single talk to nine weeks side by side.',
      meta: 'Three trajectories',
    },
    {
      to: '/destiny',
      title: 'Your Next Destiny',
      text: 'Bring your future desires and dreams to the Here and Now.',
      meta: 'Small group program',
    },
    {
      to: '/community',
      title: 'Our Community',
      text: 'MasterTalks, live Q&A and daily inspiration with like-minded people.',
      meta: 'After a call with Sabina',
    },
  ],
}

export const lifepath = {
  greeting: 'Hey Sweet ♡ Friends,',
  intro:
    'I would love to share a bit of my personal Lifepath, my personal growth & development areas, and how this brought me to my Lifework. My Lifepath has been formed around mainly three pillars.',
  pillars: [
    {
      number: 'I',
      title: 'Woman',
      text: [
        'The first one is being a Woman — figuring out what it means to be a woman at all, and following her intuition despite the contrast embedded in society. Yes, I tended to be and act differently.',
        'And yet also, most of the time I acted out of fear, confronted with my survival mechanisms, where controlling and trying too hard seemed to be the solution instead of just feeling and calming down my nervous system. This mirrored strongly in the type of relationships I attracted around me.',
      ],
    },
    {
      number: 'II',
      title: 'Motherhood',
      text: [
        'My second pillar has its exclusive focus on Motherhood. When stepping into motherhood my journey accelerated immensely. I became aware of my behaviour more sharply. I decided to go all in — and in the meantime held all lines of responsibility at the same time.',
        'An undoable job, which eventually led to more precise decisions and a higher level of self-care. Knowing deeply that this would have the necessary consequences, mostly for the ones closest to me.',
        'In 2018 I received my call into the Dark, also known as restoring the connection with my Inner Feminine Wisdom — not knowing I was pregnant with my fifth child, yet fully informed by him clearly. From then on I followed more sharply than ever and stepped into my Mission: the call to support Humanity.',
      ],
    },
    {
      number: 'III',
      title: 'Creativity',
      text: [
        'The last couple of years my focus has intensified on the teachings of the Direct Path of Awakening. Learning and remembering what it means to be Me, how to keep opening up and freeing myself, and aligning to the best of my ability with the Higher Intelligence, so to say.',
        'And that’s where my third pillar comes in: bringing in Creativity to the max. I love to sing, create songs in the moment, guide family concerts, inspire and support groups of people — and be creative in how to solve all kinds of things. Yup, that’s Me!',
      ],
    },
  ],
  closing: [
    'I hope I could inspire you with my experience so far. Looking forward to what comes next, and to be of support to You to make life a smoother, chiller and the most Loving event.',
    'As it’s meant to be.',
  ],
}

// ---------------------------------------------------------------------------
// MY GIFTS TO YOU
// ---------------------------------------------------------------------------

export const gifts = {
  lead: 'One of the most precious gifts we can give ourselves in life is to bring all of our attention inward, and to have someone at your side who supports you in the ‘right’ direction.',
  body: [
    'My guidance is aimed at tracking, together with you, what your highest and brightest beneficial pathway is.',
    'You can expect directness, honesty, clarity and a lot of laughter while we deconstruct and unravel the layers to uncover your true Self as smoothly and instantly as possible.',
  ],
  forWhom:
    'For the eternal beginner and the advanced practitioner. For everyone who feels the call, is committed to go all in, and is open to experience new levels in her/himself.',
  checkIn:
    'During this 20-minute call we get to know each other. We explore where you are at, and which possibility would be the perfect match for you if you feel like getting on board with me.',
  topicsIntro:
    'The main thread is the recognition of Self. From this centrepoint we make clear which topics are yours, and which are your Gifts the world is waiting for.',
  topics: [
    'Intuitive and Emotional Awareness',
    'Deconstructing Family / Lineage Patterns',
    'Natural Parenting',
    'Integrity',
    'Trigger Awareness',
    'Emotional Maturity',
    'Clear and Connected Communication',
    'True and Honest Living',
    'Nervous System Regulation',
    // ⚠️ De verificat cu Sabina: formulările despre vindecare pot fi citite ca promisiuni medicale.
    'Physical Awareness — German New Medicine Perspective',
    'Instant healing / dissolving thoughts',
    'Self-authority',
    'Following the Highest Excitement',
  ],
  forms: [
    'Dialogue',
    'Awareness exercises, clarity-of-mind training',
    'Dissolving triggers',
    'Breathing exercises',
    'Reframe / Rewiring / Reprogramming mind techniques like EFT',
    'Guided meditations',
  ],
  trajectoriesIntro:
    'Three types of trajectories — each very powerful on its own, yet different in approach and timespan. Pick the one you connect with most. Uncertain? Book the Free Check-in Call first, then decide what fits you best.',
  trajectories: [
    {
      title: 'The ONE Talk',
      duration: '1 session · 1.5 hours',
      text: 'Share your desire or theme upfront. During the session I tune in on where you are at, and we dive into whatever wants to be touched upon. Very helpful when you feel ‘stuck’ or need an instant reflection on a situation. Afterwards you receive the recording, and we close via email to distil the ‘golden nuggets’.',
      includes: [
        'One session of 1.5 hours',
        'Recording of the session',
        'Email closure',
        'Invitation to the private ReflectionTalks community',
      ],
      price: 110,
      launchPrice: 85,
      subject: 'Booking: The ONE Talk',
    },
    {
      title: 'Three Days ~ Three Waves',
      duration: '3 sessions · 1.5 hours each',
      text: 'Three moments in a row where we unravel and deconstruct specific themes or patterns you bring up — three powerful cleansing waves. After the first two sessions you receive a clear message to work with, as we build momentum towards the last one. Expect great clarity that will change your life for the better.',
      includes: [
        'Three sessions of 1.5 hours',
        'Practices and exercises',
        'Recorded sessions',
        'Invitation to the private ReflectionTalks community',
      ],
      price: 250,
      launchPrice: 150,
      subject: 'Booking: Three Days ~ Three Waves',
      featured: true,
    },
    {
      title: 'Your Lifepath, YOUR Gift',
      duration: '9 weeks · 9 sessions',
      text: 'For a more fundamental transformation. For nine weeks I walk by your side, with in-the-moment check-ins between sessions. Your day-to-day baseline will be fully cleared out. This asks commitment and courage — and once you find the rhythm, your lifepath will support you, big time.',
      includes: [
        'Nine sessions of one hour',
        'Full support in between sessions',
        'Practices and exercises',
        'Recorded sessions',
        'Invitation to the private ReflectionTalks community',
      ],
      price: 1250,
      launchPrice: 555,
      subject: 'Booking: Your Lifepath, YOUR Gift',
    },
  ],
}

// ---------------------------------------------------------------------------
// YOUR NEXT DESTINY PROGRAM
// ---------------------------------------------------------------------------

export const destiny = {
  questions: [
    'What if your Destiny is not a place somewhere in the future?',
    'What if you were able to bring your future desires and dreams to the Here and Now?',
    'What if you were able to instantly live your Life to its fullest potential?',
  ],
  // Formularea scurtă de pe afișul „Your Next Destiny — The Journey”.
  subtitle: 'A program to realise, expand and live from your highest potential.',
  // ⚠️ Durata: site-ul spune 6 săptămâni, afișul spune 3 luni — de confirmat cu Sabina.
  lead: 'Your Next Destiny is a program that guides you directly to your highest potential available. Within six weeks you go through the phases to rearrange your inner processes — to realise the Future is Now, and only Now.',
  expect: [
    { icon: 'eye', text: 'Clarity on your Future Vision' },
    { icon: 'expand', text: 'Tools to hold your Expansion' },
    { icon: 'compass', text: 'Guidance to navigate from your higher potential' },
    { icon: 'crown', text: 'Full Ownership of your Life' },
    { icon: 'heart', text: 'Awareness on the highest level' },
    { icon: 'lotus', text: 'Let go of your small ‘personal’ self' },
    { icon: 'star', text: 'Live it daily — in every aspect' },
  ] satisfies { icon: IconName; text: string }[],
  motto: 'No more setbacks. Simple. Joyful. Clear. Direct.',
  forWhom: 'For the Ones ready to take this gentle — and most powerful — leap ever.',
  format: [
    'Six weeks, with six weekly group sessions',
    'Unlimited coaching by the ReflectionTalks team',
    'Reflections, activations, practices & exercises',
    'Private group space',
    'ReflectionFriends',
  ],
  duration: '6 weeks', // ⚠️ vezi durata de mai sus
  nextGroup: 'Dates coming soon', // ⚠️ datele noii grupe, de la Sabina
  seats: 8,
  price: 450, // ⚠️ prețul fără reducerea early-bird (care a expirat pe 1 decembrie)
}

// ---------------------------------------------------------------------------
// MONTHLY COMMUNITY
// ---------------------------------------------------------------------------

export const community = {
  lead: 'The power behind a like-minded community is incredible. It’s in our innate being that we want to connect with others.',
  motto: 'We feel it. We know it. We simply need it.',
  body: [
    'If we consciously all want the same, for ourselves and for the other, something magical starts to happen — at quite an accelerated pace, if we like. More Intelligence comes through while aimed sharply on Integrity, and embodiment is immediate when we hold each other accountable.',
    'In our Monthly Community we gather, make new friendships, respect, hold and support each other. Most of all, we encourage each other to step into that higher version of ourselves. What you don’t see, others will mirror back. It’s in the Reflection that true power hides. Use it wisely!',
  ],
  themeNote:
    'Every month is designed around a specific theme — our focus point, which we activate and deepen while exploring different angles and perspectives.',
  // Comunitatea e gratuită. Se intră doar cu invitație, după un apel sau o sesiune 1:1 cu Sabina.
  access: 'Free · by personal invitation',
  // ⚠️ Formulare nouă (decizia de acces), de confirmat cu Sabina.
  join: [
    'Book a free 20-minute call, or one of my 1:1 trajectories.',
    'We meet, and if it feels right for both of us, I personally invite you in.',
  ],
  includes: [
    'MasterTalk designed around the theme',
    'Live Q & A session',
    'Unlimited coaching in the Community Space',
    'Practices and exercises',
    'Daily inspirations & activations',
    'Community Space with like-minded people',
    'Extra bonus discounts on personal coaching',
  ],
}

// ---------------------------------------------------------------------------
// PODCAST
// ---------------------------------------------------------------------------

export const podcast = {
  lead: 'Natural human experiences cover it all.',
  body: [
    'It’s in our daily lives we meet ourselves and face the challenges.',
    'It’s in our shared true stories we recognise, lift each other up and simply thrive.',
    'It’s in our connection with each other we become unstoppable.',
  ],
  episodes: [
    {
      number: 1,
      title: 'What does it mean to be ‘carried’ by life?',
      subtitle: 'The collective wound of ‘trying too hard’',
    },
    {
      number: 2,
      title: 'The Power of Receiving',
      subtitle: 'The hidden power of our feminine aspect',
    },
    {
      number: 3,
      title: 'The Gift of a Physical Catalyst',
      subtitle: 'The truth behind diseases', // ⚠️ formulare medicală, de verificat cu Sabina
    },
  ],
}
