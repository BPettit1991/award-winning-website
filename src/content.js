// Single source of truth for page copy, links and structured data.
// Every fact here comes from rainbowconnections.com.au. Check with the team before changing one.

export const SITE = {
  url: "https://rainbowconnections.com.au",
  name: "Rainbow Connections Disability Services",
  shortName: "Rainbow Connections",
  phone: "02 4313 1690",
  phoneHref: "tel:+61243131690",
  mobiles: [
    { name: "Natalie", label: "0422 590 867", href: "tel:+61422590867" },
    { name: "Ben", label: "0422 590 938", href: "tel:+61422590938" },
  ],
  email: "info@rainbowconnections.com.au",
  hours: "Monday to Friday, 9am to 5pm",
  region: "Central Coast and Newcastle, NSW",
  abn: "31 664 046 842",
  ndisProvider: "4050171208",
  facebook: "https://www.facebook.com/rainbowconnectionsdisabilityservices/",
  instagram: "https://www.instagram.com/rainbowconnectionsds/",
};

// Pages of this site link to each other by file name, so the links work wherever the site is served from.
const page = (path) => path;

// The main menu, the same on every page.
export const NAV = [
  ["About", "about.html"],
  ["Meet the team", "team.html"],
  ["Our services", "services.html"],
  ["Affirming care", "affirming-care.html"],
  ["Pricing", "pricing.html"],
  ["Contact", "contact.html"],
];

// The NDIS guides, shown under one "Guides" heading in the menu.
export const GUIDES = [
  ["NDIS support categories", "ndis-support-categories.html"],
  ["Your rights and safety", "ndis-participant-rights-and-safety.html"],
  ["What makes a good provider", "ndis-practice-standards.html"],
  ["Telehealth support", "ndis-telehealth-support.html"],
];

export const LINKS = {
  getSupport: page("get-support.html"),
  services: page("services.html"),
  affirmingCare: page("affirming-care.html"),
  team: page("team.html"),
  about: page("about.html"),
  pricing: page("pricing.html"),
  contact: page("contact.html"),
  home: page("index.html"),
  careers: page("careers.html"),
  easyRead: page("easy-read.html"),
  privacy: page("privacy.html"),
  accessibility: page("accessibility.html"),
  complaints: page("complaints.html"),
  intakeForm: "https://forms.office.com/r/H1qZmqtz2d",
  // anonymous complaints, feedback and compliments (Microsoft Forms)
  anonFeedback:
    "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=tODv3rNS_kqHdhJ4TZ8RiZ7QRS-3dQFOu9tLqZMbG7lURjU0VjFLS000VFhRSTJDV0xCUkVZNjUwOC4u",
};

// The hero sign: the logo redrawn as neon tubes. Each part is a crisp tube image over its own soft glow,
// placed by [left %, top %, width %] of the sign. `at` is when it strikes (seconds after load),
// `flutter` and `breathe` are its idle clocks, kept unequal so the sign never repeats in step.
// Generated from the logo artwork. Set to null to bring back the 3D rainbow.
export const HERO_SIGN = {
  dir: "/img/rc/neon/",
  width: 1800,
  height: 1034,
  label: "Rainbow Connections Disability Services",
  parts: [
    { id: "band1", at: 3.0, flutter: 6.1, breathe: 9.7, blip: false, tube: [24.95, 5.701, 51.625], glow: [20.667, -6.576, 60.0] },
    { id: "band2", at: 3.18, flutter: 5.3, breathe: 11.3, blip: false, tube: [26.325, 10.313, 47.25], glow: [21.556, -1.547, 56.0] },
    { id: "band3", at: 3.36, flutter: 7.3, breathe: 8.9, blip: false, tube: [32.15, 15.796, 38.275], glow: [28.0, 3.868, 46.444] },
    { id: "band4", at: 3.54, flutter: 3.9, breathe: 10.1, blip: false, tube: [38.175, 21.236, 27.875], glow: [34.222, 9.283, 35.556] },
    { id: "word1", at: 2.3, flutter: 4.7, breathe: 7.9, blip: true, tube: [13.8, 30.418, 72.5], glow: [6.889, 20.888, 83.556] },
    { id: "word2", at: 3.9, flutter: 4.3, breathe: 12.7, blip: true, tube: [4.55, 39.252, 89.025], glow: [-1.778, 47.191, 100.0] },
    { id: "wings", at: 4.5, flutter: 8.3, breathe: 6.7, blip: false, tube: [2.55, 30.418, 95.4], glow: [-3.556, 22.048, 107.111] },
    { id: "tag", at: 4.9, flutter: 3.1, breathe: 9.1, blip: true, tube: [16.45, 89.382, 63.775], glow: [12.0, 77.749, 72.0] },
  ],
};

export const RAINBOW = ["#F06C90", "#F0B454", "#FCE460", "#C0D8A8", "#A8CCF0", "#CC78B4"];

export const HERO = {
  title: "We see you in full colour.",
  accent: "full colour.",
  lede: "We're the support workers who built the provider we always wished existed. Feminist, neuro-affirming and LGBTIQA+ inclusive. The whole of you, seen and backed, from day one.",
  facts: [
    ["Who we are", "Registered NDIS provider"],
    ["Where", "Central Coast and Newcastle"],
    ["Run by", "Support workers, since 2022"],
  ],
};

export const MANIFESTO = [
  "Most people spend years being asked to shrink.",
  "Right name, wrong shift.",
  "Sensory needs, no plan.",
  "Identity, on paper only.",
  "We do the opposite.",
  "We build support around the whole, real, technicolour you.",
];

export const SUPPORTS = [
  {
    id: "daily-personal-care",
    name: "Daily personal care",
    codes: "NDIS 0107",
    blurb:
      "Support with the everyday personal things, delivered with dignity and privacy, at your pace, by workers you get to know.",
    looks: [
      "Morning and evening routines",
      "Showering, dressing and grooming",
      "Medication prompting and monitoring",
      "Support that respects your body and boundaries",
    ],
  },
  {
    id: "community-access",
    name: "Getting out and about",
    codes: "NDIS 0125 and 0108",
    blurb:
      "Support to reach the places and people that matter, plus safe, reliable transport to get there.",
    looks: [
      "Getting to appointments and errands",
      "Social outings and community events",
      "Transport in a support worker's vehicle",
      "Building confidence using public transport",
    ],
  },
  {
    id: "life-skills",
    name: "Daily living and life skills",
    codes: "NDIS 0117 and 0120",
    blurb:
      "Patient, practical support to build the everyday skills you want. We work alongside you, not for you, so skills stick.",
    looks: [
      "Cooking, meal planning and shopping",
      "Budgeting and managing money",
      "Household tasks, cleaning and laundry",
      "Routines, organisation and appointments",
    ],
  },
  {
    id: "social-participation",
    name: "Social and group activities",
    codes: "NDIS 0116 and 0136",
    blurb:
      "Connection on your terms. A busy group or something quieter, we help you find belonging in a way that feels right.",
    looks: [
      "Group and centre-based activities",
      "Interest-based groups and workshops",
      "Participant-led community projects",
      "Making and keeping friendships",
    ],
  },
  {
    id: "community-nursing",
    name: "Community nursing care",
    codes: "NDIS 0114",
    blurb:
      "Clinical support from registered nurses, planned with your GP and health team. Nursing places are limited right now, so ask us what we can offer.",
    looks: ["Clinical care from registered nurses", "Care coordinated with your health team"],
  },
];

export const COMMUNITY = {
  title: "You'll find us out in the",
  accent: "community.",
  body: "We set up a stall at local pride and community days like the Coastal Twist Festival. Come and say hello, meet the people behind the phone, and ask us anything about support.",
  caption: "The team at our stall at the Coastal Twist Festival.",
  alt: "Four Rainbow Connections team members in bright rainbow outfits posing and laughing in front of the Rainbow Connections stall at the Coastal Twist Festival, with paper lanterns, pride flags and a banner behind them",
};

export const AFFIRMING = {
  title:
    "We treat neurodivergent traits as glimmers, the things that light you up. Never deficits.",
  pillars: [
    {
      name: "Gender-affirming care",
      body: "Right name and pronouns, every shift, every time, without you having to ask twice. Workers who understand transition, identity and the health system around both.",
      points: ["Pronouns respected, always", "Support at appointments", "LGBTIQA+ workers on staff"],
    },
    {
      name: "Neuro-affirming care",
      body: "Sensory needs planned for before we arrive, communication your way, whether that's spoken, typed or AAC, and no pressure to mask. Your routines and interests are strengths we build on.",
      points: ["Sensory plans, not surprises", "Communication your way", "No masking required"],
    },
  ],
};

export const TEAM_PHOTOS = [
  { src: "/img/rc/team-balloons-duo.jpg", w: 900, h: 600, alt: "Two team members laughing among bright balloons", x: 2, y: 4, r: -5, size: 26 },
  { src: "/img/rc/team-with-shepherd.jpg", w: 700, h: 1050, alt: "A team member crouching with an arm around a German shepherd", x: 31, y: 2, r: 4, size: 14 },
  { src: "/img/rc/team-pride-flag.jpg", w: 900, h: 600, alt: "A team member holding a rainbow pride flag wide behind them", x: 48, y: 5, r: -3, size: 25 },
  { src: "/img/rc/team-confetti.jpg", w: 700, h: 1050, alt: "A team member sitting cross-legged in falling confetti in front of a wall of balloons", x: 79, y: 3, r: 5, size: 15 },
  { src: "/img/rc/team-ribbons.jpg", w: 900, h: 600, alt: "A team member in a rainbow dress twirling rainbow silk ribbons", x: 27, y: 37, r: -4, size: 26 },
  { src: "/img/rc/team-portrait-stripes.jpg", w: 700, h: 1050, alt: "A team member in a striped band shirt, hands in pockets, looking to one side", x: 57, y: 40, r: 6, size: 13 },
  { src: "/img/rc/team-dog-in-hat.jpg", w: 900, h: 600, alt: "A team member offering a treat to a black dog wearing a pink cowboy hat", x: 73, y: 48, r: -3, size: 24 },
  { src: "/img/rc/team-plushies.jpg", w: 900, h: 600, alt: "A team member with green and blue hair playing a handheld console, with three plush toys beside them", x: 4, y: 50, r: 3, size: 27 },
  { src: "/img/rc/team-hats-duo.jpg", w: 900, h: 600, alt: "Two team members, one in a frog hat and one in a mushroom hat, in front of balloons", x: 40, y: 68, r: 2, size: 23 },
];

export const VOICES = [
  {
    quote:
      "We have had the pleasure of engaging four different support workers from Rainbow Connections over the past year, and all of them have been amazing! I am pretty funny about who I have in my home, but felt completely comfortable with all of these guys. Every one of them, but particularly our regular worker, B, goes above and beyond to make not just the client, but the whole family, feel supported. Highly recommend!",
    who: "J.G., family of a participant",
  },
  {
    quote:
      "Where do I start! Honestly Rainbow Connections has changed my life for the better, all the support workers are exceptional and truly love what they do! And they do it so well with a smile every time. My main worker is Cheyenne and she has been the light in my life I needed and couldn't produce myself. Will always recommend Rainbow Connections to anyone and everyone. All the love x",
    who: "A participant",
  },
];

// Visible FAQ and FAQPage structured data are generated from this one list.
export const FAQ = [
  {
    q: "What is Rainbow Connections Disability Services?",
    a: "Rainbow Connections is a registered NDIS provider on the Central Coast and in Newcastle, NSW. It was started in 2022 and is run by support workers. Support is feminist, neuro-affirming and LGBTIQA+ inclusive.",
  },
  {
    q: "What NDIS services does Rainbow Connections offer?",
    a: "We provide daily personal care, community access, daily living and life skills support, social and group activities, and community nursing care. We are registered across eight NDIS registration groups.",
  },
  {
    q: "Where does Rainbow Connections provide support?",
    a: "We support NDIS participants across the Central Coast and Newcastle in New South Wales, in your home and in your community.",
  },
  {
    q: "Is Rainbow Connections LGBTIQA+ inclusive?",
    a: "Yes. Your right name and pronouns are used on every shift without you having to ask twice. We have LGBTIQA+ workers on staff, and workers who understand transition, identity and the health system around both.",
  },
  {
    q: "What does neuro-affirming support mean?",
    a: "It means we plan for your sensory needs before we arrive, communicate your way, whether that's spoken, typed or AAC, and never pressure you to mask. Your routines and interests are strengths we build on.",
  },
  {
    q: "Does Rainbow Connections provide transport?",
    a: "Yes. We offer transport in a support worker's vehicle to appointments, activities and the community, plus support to build confidence using public transport.",
  },
  {
    q: "Do you offer nursing support?",
    a: "Yes, in limited numbers at the moment. Community nursing care is delivered by registered nurses and coordinated with your GP and allied health team. Get in touch and we will tell you what we can offer right now.",
  },
  {
    q: "How do I get started with Rainbow Connections?",
    a: "Send a short enquiry through our get support page, call 02 4313 1690, or email info@rainbowconnections.com.au. A member of our team will be in touch within two business days. If it's urgent, please call.",
  },
  {
    q: "Do I need to be on the NDIS already to enquire?",
    a: "No. Anyone can enquire: NDIS participants, family members or guardians, and support coordinators or plan managers, whether or not you're on the NDIS yet.",
  },
  {
    q: "When is Rainbow Connections open?",
    a: "Our phones are open Monday to Friday, 9am to 5pm. We are closed on weekends and public holidays.",
  },
];

export const ACKNOWLEDGEMENT = [
  "Rainbow Connections acknowledges the Traditional Custodians of the lands, waters and skies where we live and work: the Darkinjung people on the Central Coast, and the Awabakal and Worimi peoples in Newcastle and the Hunter. Our work also takes us onto the Country of neighbouring nations, and we acknowledge and respect each of them.",
  "We pay our respects to Elders past and present, and to every Aboriginal and Torres Strait Islander person who works with us, is supported by us, or is reading this.",
  "Aboriginal peoples have cared for this Country for many thousands of years, and continue to. Knowledge is passed from Elders to younger generations through story, song and ceremony, and the rock engravings, shell middens and ceremonial places across the region hold that history.",
  "These are living cultures, among the oldest continuing cultures on earth. The Darkinyung, Awabakal and Gathang languages are being reawakened and taught by their communities today.",
  "We honour Aboriginal and Torres Strait Islander people with disability, their families and carers. We honour Aboriginal and Torres Strait Islander LGBTIQA+ peoples, including Sistergirls and Brotherboys, who have always been part of their communities.",
  "Sovereignty was never ceded. This always was, and always will be, Aboriginal land.",
];

export const structuredData = () => {
  const org = {
    "@type": "LocalBusiness",
    "@id": `${SITE.url}/#organisation`,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: `${SITE.url}/`,
    logo: `${SITE.url}/img/rc/RC_logo.png`,
    image: `${SITE.url}/img/rc/team-full.jpg`,
    description:
      "Registered NDIS provider on the Central Coast and in Newcastle. Feminist, neuro-affirming and LGBTIQA+ inclusive disability support, run by support workers.",
    telephone: "+61243131690",
    email: SITE.email,
    foundingDate: "2022",
    taxID: SITE.abn,
    identifier: { "@type": "PropertyValue", name: "NDIS Provider Number", value: SITE.ndisProvider },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Central Coast, New South Wales" },
      { "@type": "City", name: "Newcastle, New South Wales" },
    ],
    address: { "@type": "PostalAddress", addressRegion: "NSW", addressCountry: "AU" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    sameAs: [SITE.facebook, SITE.instagram],
    knowsAbout: [
      "NDIS disability support",
      "Neuro-affirming care",
      "Gender-affirming care",
      "LGBTIQA+ inclusive disability services",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "NDIS supports",
      itemListElement: SUPPORTS.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.blurb,
          url: `${SITE.url}/${LINKS.services}#${s.id}`,
          provider: { "@id": `${SITE.url}/#organisation` },
          areaServed: "Central Coast and Newcastle, NSW",
        },
      })),
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: SITE.shortName,
        inLanguage: "en-AU",
        publisher: { "@id": `${SITE.url}/#organisation` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/#faq`,
        mainEntity: FAQ.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
};
