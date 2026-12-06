// Single source of truth for page copy, links and structured data.
// Every fact here comes from rainbowconnections.com.au. Check with the team before changing one.

export const SITE = {
  url: "https://rainbowconnections.com.au",
  name: "Rainbow Connections Disability Services",
  shortName: "Rainbow Connections",
  phone: "02 4313 1690",
  phoneHref: "tel:+61243131690",
  mobiles: [
    { label: "0422 590 867", href: "tel:+61422590867" },
    { label: "0422 590 938", href: "tel:+61422590938" },
  ],
  email: "info@rainbowconnections.com.au",
  hours: "Monday to Friday, 9am to 5pm",
  region: "Central Coast and Newcastle, NSW",
  abn: "31 664 046 842",
  ndisProvider: "4050171208",
  facebook: "https://www.facebook.com/rainbowconnectionsdisabilityservices/",
  instagram: "https://www.instagram.com/rainbowconnectionsds/",
};

const page = (path) => `${SITE.url}/${path}`;

export const LINKS = {
  getSupport: page("get-support.html"),
  services: page("services.html"),
  affirmingCare: page("affirming-care.html"),
  team: page("team.html"),
  about: page("about.html"),
  pricing: page("pricing.html"),
  contact: page("contact.html"),
  careers: page("careers.html"),
  easyRead: page("easy-read.html"),
  privacy: page("privacy.html"),
  accessibility: page("accessibility.html"),
  complaints: page("complaints.html"),
  intakeForm: "https://forms.office.com/r/H1qZmqtz2d",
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
    { id: "band1", at: 3.0, flutter: 6.1, breathe: 9.7, blip: false, tube: [25.425, 6.31, 50.375], glow: [19.333, -7.736, 62.667] },
    { id: "band2", at: 3.18, flutter: 5.3, breathe: 11.3, blip: false, tube: [26.85, 11.14, 45.775], glow: [20.222, -3.094, 58.667] },
    { id: "band3", at: 3.36, flutter: 7.3, breathe: 8.9, blip: false, tube: [30.375, 16.319, 39.45], glow: [25.333, 2.321, 50.444] },
    { id: "band4", at: 3.54, flutter: 3.9, breathe: 10.1, blip: false, tube: [38.275, 21.715, 27.2], glow: [33.333, 7.349, 37.778] },
    { id: "word1", at: 2.3, flutter: 4.7, breathe: 7.9, blip: true, tube: [14.275, 30.548, 72.025], glow: [5.778, 18.954, 86.889] },
    { id: "word2", at: 3.9, flutter: 4.3, breathe: 12.7, blip: true, tube: [4.9, 39.252, 88.675], glow: [-2.889, 37.907, 102.667] },
    { id: "wings", at: 4.5, flutter: 8.3, breathe: 6.7, blip: false, tube: [2.2, 29.852, 95.6], glow: [-6.0, 17.793, 112.0] },
    { id: "base", at: 4.25, flutter: 5.9, breathe: 7.3, blip: false, tube: [84.05, 86.945, 8.025], glow: [79.778, 77.362, 16.667] },
    { id: "tag", at: 4.9, flutter: 3.1, breathe: 9.1, blip: true, tube: [16.725, 89.513, 62.675], glow: [10.444, 75.041, 74.889] },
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
      "Clinical support from qualified nurses, planned with you, your GP and your allied health team.",
    looks: [
      "Clinical care from registered nurses",
      "Care coordinated with your health team",
      "Delivered in your home or community",
      "Clear plans you and your family understand",
    ],
  },
];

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
  { src: "/img/rc/sm-P2065150.jpg", w: 800, h: 533, alt: "Six team members laughing among rainbow balloons and confetti", x: 4, y: 6, r: -5, size: 34 },
  { src: "/img/rc/sm-P2076157.jpg", w: 800, h: 1200, alt: "A team member swirling a rainbow silk flag in a full arc", x: 41, y: 0, r: 4, size: 19 },
  { src: "/img/rc/sm-P2065164.jpg", w: 800, h: 1200, alt: "A team member celebrating with both arms up as confetti falls", x: 77, y: 8, r: -3, size: 19 },
  { src: "/img/rc/sm-P2064649.jpg", w: 800, h: 533, alt: "A team member holding up a big plush shark", x: 60, y: 54, r: 6, size: 30 },
  { src: "/img/rc/sm-P2075653.jpg", w: 800, h: 533, alt: "A team member with pink hair holding two progress pride flags", x: 10, y: 52, r: 3, size: 31 },
  { src: "/img/rc/sm-P2064675.jpg", w: 800, h: 1200, alt: "A team member holding a transgender pride flag above their head", x: 43, y: 40, r: -6, size: 16 },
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
    a: "Yes. Our community nursing care is delivered by qualified, registered nurses and coordinated with your GP and allied health team for higher or more complex health needs.",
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

export const ACKNOWLEDGEMENT =
  "Rainbow Connections acknowledges the Darkinjung, Awabakal and Worimi peoples as the Traditional Custodians of the lands and waters on which we live and work. We pay our respects to Elders past and present, and extend that respect to all Aboriginal and Torres Strait Islander people. Sovereignty was never ceded. This always was, and always will be, Aboriginal land.";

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
          url: `${LINKS.services}#${s.id}`,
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
