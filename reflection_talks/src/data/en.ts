// ---------------------------------------------------------------------------
// TEXTELE ÎN ENGLEZĂ — limba principală a site-ului.
// Preluate de pe reflectiontalks.my.canva.site (cu greșelile de tipar evidente corectate).
// Fiecare text de aici are perechea lui în nl.ts: dacă adaugi sau schimbi o cheie aici,
// `npm run build` se oprește până când are și varianta olandeză.
// Prețurile, linkurile și pozele sunt în content.ts, comune pentru ambele limbi.
// ---------------------------------------------------------------------------

import type { IconName } from '../components/Icon'

type Gain = { icon: IconName; text: string }
type Trajectory = { title: string; duration: string; text: string; includes: string[] }
// a title with one piece that must not break across lines, like “20-minute”
type KeepTogether = { start: string; keep: string; end: string }

export const en = {
  // Browser tab titles and the description Google shows, per page.
  meta: {
    titles: {
      '/': 'ReflectionTalks — Return to your natural Self',
      '/gifts': 'My Gifts to You — ReflectionTalks',
      '/destiny': 'Your Next Destiny Program — ReflectionTalks',
      '/community': 'Our Community — ReflectionTalks',
      '/story': 'My Story — ReflectionTalks',
      '/podcast': 'My PodcastTalks — ReflectionTalks',
      '/contact': 'Get in Touch — ReflectionTalks',
    } as Record<string, string>,
    description:
      'ReflectionTalks by Sabina Oulham — discover inner calmness and self-knowledge. 1:1 guidance, the Your Next Destiny program and a private community.',
  },

  // Descrierea pozelor, pentru cititoarele de ecran și pentru Google.
  alt: {
    welcome: 'Portrait of Sabina Oulham',
    banner: 'Sabina Oulham smiling, hand in her hair',
    gifts: 'Sabina Oulham smiling, hand raised to her forehead',
    destiny: 'Sabina Oulham blowing a kiss',
    community: 'Close-up portrait of Sabina Oulham',
    podcast: 'Sabina Oulham, podcast host',
    contact: 'Sabina Oulham looking into the camera',
    landscape: 'A river valley at sunset',
    family: [
      'A family moment: smiling in the grass, laptop on the lap',
      'One of Sabina’s children in profile',
      'One of Sabina’s children smiling outdoors',
      'One of Sabina’s children in a dark jacket',
      'Sabina’s children together, making peace signs',
    ],
  },

  quote: 'Just one glimpse in an honest Reflection is needed to open up the Gateway to our natural Self.',

  // Subiectele emailurilor care se deschid din butoane (cât timp nu există Cal.com și Tally).
  mail: {
    checkIn: 'Free Check-in Call',
    destiny: 'Your Next Destiny Program',
    newsletter: 'Monthly newsletter sign-up',
    newsletterBody: (email: string) => `Please add ${email} to the monthly newsletter.`,
    team: 'Request for the ReflectionTalks team',
  },

  // The small words that come back on every page.
  ui: {
    bookCall: 'Book a free call',
    bookCallLong: 'Book a free 20-min call',
    home: 'home',
    theRiver: 'The river',
    close: 'Close',
    language: 'Language',
    mapLabel: 'The river: all pages',
    pages: 'Pages',
    youAreHere: 'You are here',
    beginning: { title: 'The beginning', line: 'Return to your natural Self.', meta: 'Home' },
    footer: {
      quote: 'Return to your natural Self.',
      more: 'More',
      moreLabel: 'More pages',
      stay: 'Stay connected',
      bottom: 'Forever connected ♡',
    },
    next: {
      label: 'Next on the river',
      backLabel: 'Back to the beginning',
      backTitle: 'Return to your natural Self',
    },
    checkIn: {
      title: 'Not sure where to start?',
      text: 'Book a free 20-minute check-in call. We get to know each other, explore where you are at, and find the perfect match for you.',
    },
    booking: {
      callTitle: 'Your free 20-minute call',
      callText: 'Twenty minutes, free of charge, just the two of us.',
      destinyTitle: 'Reserve your seat',
      destinyText: (seats: number) => `Your Next Destiny · a small group of ${seats} people.`,
      giftsText: 'One of my 1:1 trajectories. Tell me a little about you, and we choose a moment together.',
      soon: 'Online booking opens very soon. Until then, send a short email and we will find a moment together.',
      email: 'Write an email',
      instagram: 'Or a message on Instagram',
      // after the form is sent; ⚠️ new text, to check with Sabina (and how soon she answers)
      sentTitle: (name: string) => (name ? `Thank you, ${name}.` : 'Thank you.'),
      sentText: 'Your message is with me. I read every one myself, and I will write to you soon by email so we can choose a moment together.',
      bookedText: 'Your call is booked. The time and the video link are in your email.',
    },
    // The little note for visitors whose browser speaks the other language (in that language).
    invite: { question: 'Prefer English?', action: 'English', close: 'Close' },
  },

  // Newsletterul: în subsol, la finalul scrisorii de pe Story și pe Podcast.
  newsletter: {
    title: 'Monthly newsletter',
    text: 'Stay up to date on the Monthly Themes, the PodcastTalks and the Gifts I send into the world.',
    // ⚠️ texte noi, scrise de noi: de verificat cu Sabina
    storyNote:
      'Would you like to stay in touch? Once a month I share the Monthly Theme, the PodcastTalks and the Gifts I send into the world.',
    podcastNote: 'Be the first to hear the new episodes.',
    pending: 'Almost there: send the email that just opened, and you are on the list.',
    field: 'Your email',
    button: 'Sign up',
  },

  // Pagini mai puțin importante: doar în subsol și pe hartă.
  pages: {
    podcast: 'PodcastTalks',
    contact: 'Get in Touch',
  },

  // RÂUL — opririle de pe drum (Home, harta-meniu și „Next on the river”)
  river: {
    story: {
      title: 'My Story',
      line: 'My Lifepath, formed around three pillars: Woman, Motherhood and Creativity.',
      meta: 'Three pillars',
      cta: 'Read my story',
    },
    gifts: {
      title: 'My Gifts to You',
      line: 'Personal trajectories — from a single talk to nine weeks side by side.',
      // no price on the home page: it comes on the Gifts page, next to what each session includes
      meta: 'One-to-one sessions',
      cta: 'See my gifts',
    },
    destiny: {
      title: 'Your Next Destiny',
      line: 'Bring your future desires and dreams to the Here and Now.',
      meta: 'Small group · 8 seats',
      cta: 'Discover the program',
    },
    community: {
      title: 'Our Community',
      line: 'MasterTalks, live Q&A and daily inspiration with like-minded people.',
      meta: 'Free · by invitation',
      cta: 'How to join',
    },
  },

  // HOME
  welcome: {
    heroTitle: { start: 'Return to your ', accent: 'natural Self' },
    heroLead: 'A place to experience and deepen your inner calmness and peace.',
    stepInside: 'Step inside',
    questionsLabel: 'Three questions to begin with',
    // Întrebările lăuntrice de pe drum. ⚠️ Sabina poate adăuga încă 4–5 ale ei.
    questions: [
      'What if your Destiny is not a place somewhere in the future?',
      'What if you were able to bring your future desires and dreams to the Here and Now?',
      'What if you were able to instantly live your Life to its fullest potential?',
    ],
    // Răspunsul Sabinei, după întrebări (din textul ei de bun venit).
    answer: ['It’s like a natural pull back to your Self.', 'A sense of feeling Home, Alive and Free again.'],
    answerNote: 'You are ready. For sure! See you on the inside.',
    expectTitle: 'What you can expect',
    // Cum lucrează Sabina, în cuvintele ei (din „My Gifts to You”).
    ways: ['Directness', 'Honesty', 'Clarity', 'Laughter'],
    // Continuarea frazei ei din „My Gifts to You”.
    waysLine:
      'while we deconstruct and unravel the layers to uncover your true Self, as smoothly and instantly as possible.',
    readStory: 'Read my story',
    stopsTitle: 'Where would you like to begin?',
    stopsLead: 'Follow the river, and stop wherever you feel the pull.',
    firstStepTitle: 'Your first step',
    firstStepLead: 'A free 20-minute call with Sabina.',
    // Primul pas, din descrierea apelului gratuit.
    firstSteps: ['We get to know each other.', 'We explore where you are at.', 'We find the perfect match for you.'],
  },

  // MY STORY
  lifepath: {
    title: 'My Lifepath',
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
    closingTitle: 'As it’s meant to be',
    closing: [
      'I hope I could inspire you with my experience so far. Looking forward to what comes next, and to be of support to You to make life a smoother, chiller and the most Loving event.',
      'As it’s meant to be.',
    ],
    signOff: 'Lots of Love,',
    ps: 'P.S.',
  },

  // MY GIFTS TO YOU
  gifts: {
    title: 'My Gifts to You',
    lead: 'One of the most precious gifts we can give ourselves in life is to bring all of our attention inward, and to have someone at your side who supports you in the ‘right’ direction.',
    body: [
      'My guidance is aimed at tracking, together with you, what your highest and brightest beneficial pathway is.',
      'You can expect directness, honesty, clarity and a lot of laughter while we deconstruct and unravel the layers to uncover your true Self as smoothly and instantly as possible.',
    ],
    seeTrajectories: 'See the three trajectories',
    trajectoriesTitle: 'Three trajectories',
    trajectoriesIntro:
      'Three types of trajectories — each very powerful on its own, yet different in approach and timespan. Pick the one you connect with most. Uncertain? Book the Free Check-in Call first, then decide what fits you best.',
    // Prețurile sunt în content.ts (PLANS), în aceeași ordine.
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
      },
    ] as Trajectory[],
    // ⚠️ oferta de lansare: de confirmat cu Sabina dacă mai e valabilă
    launchOffer: (percent: number) => `Launch offer −${percent}%`,
    bookNow: 'Book now',
    forWhomTitle: 'For whom',
    forWhom:
      'For the eternal beginner and the advanced practitioner. For everyone who feels the call, is committed to go all in, and is open to experience new levels in her/himself.',
    exploreTitle: 'What we can explore',
    topicsIntro:
      'The main thread is the recognition of Self. From this centrepoint we make clear which topics are yours, and which are your Gifts the world is waiting for.',
    topicsTitle: 'Topics',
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
    formsTitle: 'How we work',
    forms: [
      'Dialogue',
      'Awareness exercises, clarity-of-mind training',
      'Dissolving triggers',
      'Breathing exercises',
      'Reframe / Rewiring / Reprogramming mind techniques like EFT',
      'Guided meditations',
    ],
    checkInTitle: { start: 'The free ', keep: '20-minute', end: ' call' } as KeepTogether,
    checkIn:
      'During this 20-minute call we get to know each other. We explore where you are at, and which possibility would be the perfect match for you if you feel like getting on board with me.',
  },

  // YOUR NEXT DESTINY PROGRAM
  destiny: {
    title: 'Your Next Destiny',
    questions: [
      'What if your Destiny is not a place somewhere in the future?',
      'What if you were able to bring your future desires and dreams to the Here and Now?',
    ],
    // Formularea scurtă de pe afișul „Your Next Destiny — The Journey”.
    subtitle: 'A program to realise, expand and live from your highest potential.',
    reserve: 'Reserve your seat',
    talkFirst: 'Talk it through first',
    callFirst: 'Book a free call first',
    // The four things someone needs before anything else.
    facts: { group: 'Small group', sessions: 'Weekly group sessions', next: 'Next group', price: 'Your investment' },
    seatsLabel: (n: number) => `${n} seats`,
    gainTitle: 'What you will gain',
    expect: [
      { icon: 'eye', text: 'Clarity on your Future Vision' },
      { icon: 'expand', text: 'Tools to hold your Expansion' },
      { icon: 'compass', text: 'Guidance to navigate from your higher potential' },
      { icon: 'crown', text: 'Full Ownership of your Life' },
      { icon: 'heart', text: 'Awareness on the highest level' },
      { icon: 'lotus', text: 'Let go of your small ‘personal’ self' },
      { icon: 'star', text: 'Live it daily — in every aspect' },
    ] as Gain[],
    howTitle: 'How it works',
    // ⚠️ Durata: site-ul spune 6 săptămâni, afișul spune 3 luni — de confirmat cu Sabina.
    lead: 'Your Next Destiny is a program that guides you directly to your highest potential available. Within six weeks you go through the phases to rearrange your inner processes — to realise the Future is Now, and only Now.',
    motto: 'No more setbacks. Simple. Joyful. Clear. Direct.',
    formatTitle: 'What it looks like',
    format: [
      'Six weeks, with six weekly group sessions',
      'Unlimited coaching by the ReflectionTalks team',
      'Reflections, activations, practices & exercises',
      'Private group space',
      'ReflectionFriends',
    ],
    whoTitle: 'Who it is for',
    forWhom: 'For the Ones ready to take this gentle — and most powerful — leap ever.',
    room: (seats: number, next: string) => `There is room for ${seats} people. ${next}.`,
    duration: '6 weeks', // ⚠️ vezi durata de mai sus
    nextGroup: 'Dates coming soon', // ⚠️ datele noii grupe, de la Sabina
  },

  // MONTHLY COMMUNITY
  community: {
    title: 'Our Community',
    lead: 'The power behind a like-minded community is incredible. It’s in our innate being that we want to connect with others.',
    motto: 'We feel it. We know it. We simply need it.',
    // Comunitatea e gratuită. Se intră doar cu invitație, după un apel sau o sesiune 1:1 cu Sabina.
    access: 'Free · by personal invitation',
    powerTitle: 'The power is in the Reflection',
    body: [
      'If we consciously all want the same, for ourselves and for the other, something magical starts to happen — at quite an accelerated pace, if we like. More Intelligence comes through while aimed sharply on Integrity, and embodiment is immediate when we hold each other accountable.',
      'In our Monthly Community we gather, make new friendships, respect, hold and support each other. Most of all, we encourage each other to step into that higher version of ourselves. What you don’t see, others will mirror back. It’s in the Reflection that true power hides. Use it wisely!',
    ],
    insideTitle: 'What’s inside',
    themeNote:
      'Every month is designed around a specific theme — our focus point, which we activate and deepen while exploring different angles and perspectives.',
    includes: [
      'MasterTalk designed around the theme',
      'Live Q & A session',
      'Unlimited coaching in the Community Space',
      'Practices and exercises',
      'Daily inspirations & activations',
      'Community Space with like-minded people',
      'Extra bonus discounts on personal coaching',
    ],
    joinTitle: 'How to join',
    // ⚠️ Formulare nouă (decizia de acces), de confirmat cu Sabina.
    join: [
      'Book a free 20-minute call, or one of my 1:1 trajectories.',
      'We meet, and if it feels right for both of us, I personally invite you in.',
    ],
  },

  // PODCAST
  podcast: {
    title: 'My PodcastTalks',
    lead: 'Natural human experiences cover it all.',
    body: [
      'It’s in our daily lives we meet ourselves and face the challenges.',
      'It’s in our shared true stories we recognise, lift each other up and simply thrive.',
      'It’s in our connection with each other we become unstoppable.',
    ],
    orFollow: (handle: string) => `Or follow ${handle}`,
    soonTitle: 'Coming soon',
    soonLead: 'The first episodes are on their way.',
    soonTag: 'Soon',
    episodes: [
      { number: 1, title: 'What does it mean to be ‘carried’ by life?', subtitle: 'The collective wound of ‘trying too hard’' },
      { number: 2, title: 'The Power of Receiving', subtitle: 'The hidden power of our feminine aspect' },
      // ⚠️ formulare medicală, de verificat cu Sabina
      { number: 3, title: 'The Gift of a Physical Catalyst', subtitle: 'The truth behind diseases' },
    ],
  },

  // GET IN TOUCH
  contact: {
    title: 'Great to have you here',
    hook: 'Love you, and hope to see you soon!',
    lead: 'Forever connected.',
    instagramText: 'For extra inspiration and interaction, follow me on Instagram.',
    follow: (handle: string) => `Follow ${handle}`,
    newsletterTitle: 'Newsletter',
    teamTitle: 'Email the team',
    teamText: 'For PodcastTalks requests, speaking at events, or any other requests and questions.',
  },
}

export type Text = typeof en
