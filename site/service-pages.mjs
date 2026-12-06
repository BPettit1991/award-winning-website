// One page per service, each tied to the two regions we work in, so someone searching for
// "NDIS personal care Central Coast" lands on a page about exactly that. scripts/prerender.mjs
// builds them: the "what this can look like" block is lifted from the services page by `id`, so the
// two never drift apart. Everything said here is already said elsewhere on the site. Do not add
// prices or promises that the rest of the site does not make.
// The main centres we send support workers to, as confirmed by the business. Shown on every service
// page and listed in its structured data. Change the list here and every page follows.
export const SUBURBS = {
  "Central Coast": ["Gosford", "Wyong", "Tuggerah", "Terrigal", "Erina", "Woy Woy", "The Entrance"],
  Newcastle: ["Newcastle", "Lake Macquarie", "Charlestown", "Wallsend", "Maitland"],
};

export const SERVICE_PAGES = [
  {
    slug: "ndis-personal-care",
    id: "daily-personal-care",
    name: "Personal care",
    title:
      "NDIS Personal Care, Central Coast & Newcastle | Rainbow Connections",
    description:
      "NDIS personal care in your own home on the Central Coast and in Newcastle. Showering, dressing, grooming and daily routines, with workers you get to know.",
    heading: "NDIS personal care on the",
    lede: "Help with showering, dressing, grooming and daily routines, in your own home, from support workers you get to know.",
    where:
      "Our support workers come to you, in your home, across the Central Coast and Newcastle. You decide how, when and by whom.",
    funding:
      "Personal care is usually paid for from the Core Supports budget in your NDIS plan. Look for Assistance with Daily Life.",
    faqs: [
      [
        "Do you offer NDIS personal care on the Central Coast and in Newcastle?",
        "Yes. We support NDIS participants with daily personal care across the Central Coast and Newcastle in New South Wales, in your own home.",
      ],
      [
        "Can I choose who helps me with personal care?",
        "Yes. Personal care is delivered by workers you get to know, at your pace, and you decide how, when and by whom.",
      ],
    ],
  },
  {
    slug: "ndis-community-access",
    id: "community-access",
    name: "Community access and transport",
    title:
      "NDIS Community Access, Central Coast & Newcastle | Rainbow Connections",
    description:
      "NDIS community access and transport on the Central Coast and in Newcastle. Appointments, errands, outings and events, with a support worker beside you.",
    heading: "NDIS community access and transport on the",
    lede: "Support to get to appointments, errands, catch-ups and events, with safe, reliable transport to get you there.",
    where:
      "We support people to get out and about across the Central Coast and Newcastle, from a quick trip to the shops to a day at the beach.",
    funding:
      "Community access is usually paid for from Core Supports. Look for Assistance with Social and Community Participation. Regular transport may sit in its own Recurring Supports budget.",
    faqs: [
      [
        "Do you provide NDIS transport on the Central Coast and in Newcastle?",
        "Yes. We offer transport in a support worker's vehicle to appointments, activities and the community across the Central Coast and Newcastle, plus support to build confidence using public transport.",
      ],
      [
        "What can community access support be used for?",
        "Getting to appointments and errands, social outings and community events, and building confidence using public transport.",
      ],
    ],
  },
  {
    slug: "ndis-life-skills",
    id: "life-skills",
    name: "Daily living and life skills",
    title: "NDIS Life Skills, Central Coast & Newcastle | Rainbow Connections",
    description:
      "NDIS daily living and life skills support on the Central Coast and in Newcastle. Cooking, shopping, budgeting, household tasks and routines, at your pace.",
    heading: "NDIS daily living and life skills on the",
    lede: "Patient, practical support with cooking, shopping, budgeting, household tasks and routines. We work alongside you, so the skills stick.",
    where:
      "We work with you at home and out in your community across the Central Coast and Newcastle. You choose what to focus on and how much support you want.",
    funding:
      "Help with household tasks usually comes from Core Supports. Life skills coaching can come from Capacity Building, under Increased Daily Living Skills.",
    faqs: [
      [
        "Do you offer NDIS life skills support on the Central Coast and in Newcastle?",
        "Yes. We support NDIS participants with daily living and life skills across the Central Coast and Newcastle, at home and in the community.",
      ],
      [
        "What life skills can you help with?",
        "Cooking, meal planning and shopping, budgeting and managing money, household tasks, cleaning and laundry, and routines, organisation and appointments.",
      ],
    ],
  },
  {
    slug: "ndis-group-activities",
    id: "social-participation",
    name: "Social and group activities",
    title:
      "NDIS Group Activities, Central Coast & Newcastle | Rainbow Connections",
    description:
      "NDIS social and group activities on the Central Coast and in Newcastle. Group programs, interest-based workshops and participant-led community projects.",
    heading: "NDIS social and group activities on the",
    lede: "Connection on your terms. Group programs, interest-based workshops and new ways to take part in your community.",
    where:
      "We support participants across the Central Coast and Newcastle. Whether you love a busy group or prefer something quieter, ask us what is running near you.",
    funding:
      "Social and group activities are usually paid for from Core Supports. Look for Assistance with Social and Community Participation.",
    faqs: [
      [
        "Do you run NDIS group activities on the Central Coast and in Newcastle?",
        "We support NDIS participants with social and group activities across the Central Coast and Newcastle. Get in touch and we will tell you what is running near you.",
      ],
      [
        "What if I don't like big groups?",
        "That is fine. Whether you love a busy group or prefer something quieter, we help you find belonging in a way that feels right for you.",
      ],
    ],
  },
  {
    slug: "ndis-community-nursing",
    id: "community-nursing",
    name: "Community nursing care",
    title:
      "NDIS Nursing Care, Central Coast & Newcastle | Rainbow Connections",
    description:
      "NDIS community nursing care on the Central Coast and in Newcastle, delivered by registered nurses and planned with you, your GP and your health team.",
    heading: "NDIS community nursing care on the",
    lede: "Clinical support from registered nurses, planned with you, your GP and your allied health team.",
    where:
      "Nursing care is delivered in your home or community across the Central Coast and Newcastle. Our nursing team is small, so please ask us about current availability before you plan around it.",
    funding:
      "Community nursing care for higher health needs is usually paid for from the Core Supports budget in your NDIS plan.",
    faqs: [
      [
        "Do you offer NDIS community nursing on the Central Coast and in Newcastle?",
        "Yes. Our community nursing care is delivered by qualified, registered nurses and coordinated with your GP and allied health team. Our nursing team is small, so please ask us about current availability.",
      ],
    ],
  },
];
