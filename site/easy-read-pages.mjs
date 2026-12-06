// Easy Read versions of the pages the live site never had one for. scripts/easy-read-pages.mjs turns
// each entry into a page that looks like the other Easy Read pages.
//
// Writing rules: one idea per line, short everyday words, say who does what, no jargon without
// explaining it. Every fact here comes from the matching full page (`full`). If that page changes,
// change this too.
const PHONE = '<a class="er-phone" href="tel:+61243131690">02 4313 1690</a>';
const EMAIL =
  '<a href="mailto:info@rainbowconnections.com.au">info@rainbowconnections.com.au</a>';

export const EASY_READ_PAGES = [
  {
    file: "easy-read-team.html",
    full: ["Full team page", "team.html"],
    topic: "Our team",
    title: "Easy Read: Our team",
    description:
      "Easy Read: the people who work at Rainbow Connections. Our leaders, our support workers, and how you choose who supports you.",
    heading: ["Meet the", "team"],
    lede: "This page tells you about the people who work here.",
    cards: [
      {
        title: "Who we are",
        lines: [
          "Support work is personal.",
          "It matters who comes to your door.",
          "So we want you to know our team.",
        ],
      },
      {
        title: "Our leaders",
        lines: [
          "<strong>Natalie</strong> is the Director.",
          "Natalie started Rainbow Connections.",
          "<strong>Ben</strong> is the Chief of Operations.",
          "Ben helps everything run well.",
        ],
      },
      {
        title: "Our support workers",
        lines: [
          "Our support workers are:",
          "<strong>Cheyenne</strong>",
          "<strong>Indo</strong>",
          "<strong>Juno</strong>",
          "<strong>Nic</strong>",
          "<strong>Tab</strong>",
          "<strong>Wendy</strong>",
        ],
      },
      {
        title: "You choose",
        lines: [
          "You can get to know your workers.",
          "You decide who supports you.",
        ],
      },
      {
        title: "Want to know more?",
        lines: [
          "The full team page has photos.",
          "It has a story about each person.",
          "It uses harder words.",
        ],
        buttons: [["See the full team page", "team.html"]],
      },
    ],
  },
  {
    file: "easy-read-contact.html",
    full: ["Full Contact page", "contact.html"],
    topic: "Contact us",
    title: "Easy Read: Contact us",
    description:
      "Easy Read: how to contact Rainbow Connections. Our phone numbers, our email, when we are open and where we work.",
    heading: ["Contact", "us"],
    lede: "This page tells you how to talk to us.",
    cards: [
      {
        title: "Call us",
        lines: [
          `Our office number is ${PHONE}.`,
          'You can call Natalie on <a class="er-phone" href="tel:+61422590867">0422 590 867</a>.',
          'You can call Ben on <a class="er-phone" href="tel:+61422590938">0422 590 938</a>.',
        ],
      },
      { title: "Email us", lines: [`Our email is ${EMAIL}.`] },
      {
        title: "When we are open",
        lines: [
          "We are open Monday to Friday.",
          "We are open from 9am to 5pm.",
          "We are closed on weekends.",
          "We are closed on public holidays.",
        ],
      },
      {
        title: "Where we work",
        lines: [
          "We work on the Central Coast.",
          "We work in Newcastle.",
          "We come to you.",
          "We can support you at home.",
          "We can support you out in your community.",
        ],
      },
      {
        title: "Tell us what you think",
        lines: [
          "You can tell us when something is good.",
          "You can tell us when something is wrong.",
          'Email <a href="mailto:feedback@rainbowconnections.com.au">feedback@rainbowconnections.com.au</a>.',
        ],
        buttons: [["How to complain", "easy-read-complaints.html"]],
      },
      {
        title: "Want support from us?",
        lines: [
          "Send us a short message.",
          "We will get back to you in 2 business days.",
        ],
        buttons: [["How to get support", "easy-read-get-support.html"]],
      },
    ],
  },
  {
    file: "easy-read-careers.html",
    full: ["Full Careers page", "careers.html"],
    topic: "Work with us",
    title: "Easy Read: Work with us",
    description:
      "Easy Read: working at Rainbow Connections. Why people work with us, who we are looking for, the checks you need and how to apply.",
    heading: ["Work with", "us"],
    lede: "This page is about jobs at Rainbow Connections.",
    cards: [
      {
        title: "Why work with us",
        lines: [
          "Support workers started our company.",
          "People who have done the work make the decisions.",
          "We give you fair rosters.",
          "We answer the phone when you need help.",
          "We pay fairly and on time.",
        ],
      },
      {
        title: "What we believe",
        lines: [
          "Everyone is welcome here.",
          "We are feminist.",
          "We welcome neurodivergent people.",
          "We welcome LGBTIQA+ people.",
        ],
      },
      {
        title: "Who we are looking for",
        lines: [
          "Disability support workers.",
          "People who have a disability.",
          "People who are neurodivergent.",
          "People from the LGBTIQA+ community.",
          "Registered nurses who want to work in the community.",
          "You can talk to us even if we have no job ad right now.",
        ],
      },
      {
        title: "Checks you need",
        lines: [
          "Most jobs need these:",
          "An NDIS Worker Screening Check.",
          "A Working with Children Check.",
          "A First Aid certificate.",
          "The NDIS Worker Orientation Module.",
          "We can help you get them.",
        ],
      },
      {
        title: "How to apply",
        lines: [
          "Send us your resume.",
          "A resume is a list of your jobs, study and skills.",
          "You can make it colourful.",
          "Show us who you are.",
          "We read every application.",
        ],
        buttons: [["See the full Careers page", "careers.html"]],
      },
    ],
  },
  {
    file: "easy-read-accessibility.html",
    full: ["Full Accessibility page", "accessibility.html"],
    topic: "Using this website",
    title: "Easy Read: Using this website",
    description:
      "Easy Read: how Rainbow Connections makes this website easy to use, how to make the words bigger, and what to do if something is hard to use.",
    heading: ["Using this", "website"],
    lede: "We want everyone to be able to use this website.",
    cards: [
      {
        title: "What we do",
        lines: [
          "You can use this website with a keyboard.",
          "You can use it with a screen reader.",
          "A screen reader is a tool that reads the page out loud.",
          "Pictures have words that describe them.",
          "The website works on a phone.",
        ],
      },
      {
        title: "Make the words bigger",
        lines: [
          "You can zoom in to make things bigger.",
          "On most computers, hold Ctrl or Cmd and press +.",
          "The website follows the settings on your device.",
          "If your device is set to less movement, the website moves less.",
        ],
      },
      {
        title: "Other ways to get information",
        lines: [
          "We can give you information in Easy Read.",
          "We can give it to you in large print.",
          "We can read it to you.",
          "We can tell you by phone or in person.",
          "This is free.",
          "Just ask us.",
        ],
      },
      {
        title: "Need an interpreter?",
        lines: [
          'Call TIS National on <a class="er-phone" href="tel:131450">131 450</a>.',
          "An interpreter helps you talk in your language.",
          "You can also call us through the National Relay Service.",
        ],
      },
      {
        title: "Is something hard to use?",
        lines: [
          "Please tell us.",
          "We want to fix it.",
          `Call ${PHONE}.`,
          `Or email ${EMAIL}.`,
          "We will reply in 2 business days.",
        ],
      },
    ],
  },
  {
    file: "easy-read-ndis-support-categories.html",
    full: ["Full guide", "ndis-support-categories.html"],
    topic: "What your NDIS plan pays for",
    title: "Easy Read: What your NDIS plan pays for",
    description:
      "Easy Read guide to NDIS support budgets. Core, Capacity Building, Capital and Recurring supports, and where Rainbow Connections can help.",
    heading: ["What your NDIS plan", "pays for"],
    lede: "Your NDIS plan has money for different things. This page explains them.",
    cards: [
      {
        title: "Budgets",
        lines: [
          "Your plan can have up to 4 budgets.",
          "A budget is money for one kind of support.",
          "Not everyone has all 4.",
          "That is okay.",
        ],
      },
      {
        title: "Core Supports",
        lines: [
          "This budget is for everyday help.",
          "It can pay for help with showering and dressing.",
          "It can pay for help at home.",
          "It can pay for going out.",
          "Most of our work is paid from this budget.",
        ],
      },
      {
        title: "Capacity Building",
        lines: [
          "This budget is for learning skills.",
          "It helps you do more things yourself.",
          "We can help you learn life skills.",
          "We do not do therapy.",
          "We do not do support coordination.",
          "We work with the people who do.",
        ],
      },
      {
        title: "Capital Supports",
        lines: [
          "This budget is for equipment.",
          "Like a wheelchair or a communication device.",
          "It can pay for changes to your home.",
          "We do not sell equipment.",
          "We can support you to use the equipment you have.",
        ],
      },
      {
        title: "Recurring Supports",
        lines: [
          "This budget is for things you use all the time.",
          "Transport is one example.",
          "We can drive you to appointments and activities.",
        ],
      },
      {
        title: "Not sure what is in your plan?",
        lines: [
          "Look in the myplace app.",
          "Read your plan.",
          "Ask your planner or support coordinator.",
          "Or ask us.",
          "We can go through your plan with you.",
        ],
        buttons: [["How to get support", "easy-read-get-support.html"]],
      },
    ],
  },
  {
    file: "easy-read-ndis-rights-and-safety.html",
    full: ["Full guide", "ndis-participant-rights-and-safety.html"],
    topic: "Staying safe with any provider",
    title: "Easy Read: Staying safe with any provider",
    description:
      "Easy Read guide to your rights and safety on the NDIS. What every provider must do, and what to do if something is not right.",
    heading: ["Staying safe with", "any provider"],
    lede: "You have the right to feel safe with every NDIS provider. Not just us.",
    cards: [
      {
        title: "What safeguarding means",
        lines: [
          "Safeguarding means keeping you safe.",
          "Safe from being hurt.",
          "Safe from being treated badly.",
          "Safe from people taking advantage of you.",
          "Every NDIS provider must do this.",
          "It is the law.",
        ],
      },
      {
        title: "You can still make choices",
        lines: [
          "Being safe does not mean you cannot try new things.",
          "You can make your own choices.",
          "You can take some risks.",
          "This is called dignity of risk.",
        ],
      },
      {
        title: "What every provider should do",
        lines: [
          "Check and train their workers.",
          "Let you choose your supports and your workers.",
          "Give you an easy way to speak up.",
          "Keep your information private.",
          "Talk with you in a way that works for you.",
          "Let you bring someone you trust.",
        ],
      },
      {
        title: "If something is not right",
        lines: [
          "1. Tell someone you trust.",
          "2. Tell the provider.",
          "3. The provider should listen and tell you what they did.",
          "4. You can tell the NDIS Commission at any time.",
          "Your supports should not change because you spoke up.",
        ],
      },
      {
        title: "The NDIS Commission",
        lines: [
          "The NDIS Commission checks on NDIS providers.",
          'Call them on <a class="er-phone" href="tel:1800035544">1800 035 544</a>.',
          "The call is free.",
        ],
      },
      {
        title: "In danger right now?",
        lines: [
          'Call <a class="er-phone" href="tel:000">000</a>.',
          "Your safety comes first.",
        ],
        buttons: [
          ["Being safe with us", "easy-read-safeguarding.html"],
          ["How to complain", "easy-read-complaints.html"],
        ],
      },
    ],
  },
  {
    file: "easy-read-ndis-good-provider.html",
    full: ["Full guide", "ndis-practice-standards.html"],
    topic: "What makes a good provider",
    title: "Easy Read: What makes a good provider",
    description:
      "Easy Read guide to choosing an NDIS provider. The rules good providers follow, and questions you can ask before you say yes.",
    heading: ["What makes a", "good provider"],
    lede: "This page helps you choose an NDIS provider.",
    cards: [
      {
        title: "The rules",
        lines: [
          "Registered NDIS providers must follow rules.",
          "The rules are called the NDIS Practice Standards.",
          "Someone from outside checks the provider.",
          "This check is called an audit.",
        ],
      },
      {
        title: "What the rules are about",
        lines: [
          "Your rights.",
          "How the provider is run.",
          "How your supports are planned and given.",
          "Safe places and safe workers.",
        ],
      },
      {
        title: "Questions you can ask",
        lines: [
          "How do you check and train your workers?",
          "What happens if I have a problem?",
          "How much choice do I get?",
          "What can you not do for me?",
          "Are you registered?",
          "A good provider is happy to answer.",
        ],
      },
      {
        title: "About us",
        lines: [
          "We are a registered NDIS provider.",
          "A company called Global Compliance Certification checks us.",
          "Our workers have an NDIS Worker Screening Check.",
          "We answer complaints in 2 business days.",
          "We tell you what we can and cannot do.",
        ],
        buttons: [["Your rights", "easy-read-your-rights.html"]],
      },
    ],
  },
  {
    file: "easy-read-ndis-telehealth.html",
    full: ["Full guide", "ndis-telehealth-support.html"],
    topic: "Support by phone or video",
    title: "Easy Read: Support by phone or video",
    description:
      "Easy Read guide to telehealth. Getting NDIS support by phone or video call, who it suits, what you need and how to ask for it.",
    heading: ["Support by", "phone or video"],
    lede: "Some support can happen on a phone call or a video call. This is called telehealth.",
    cards: [
      {
        title: "What we can do by phone or video",
        lines: ["Life skills coaching.", "Social and group activities."],
      },
      {
        title: "What we cannot do by phone or video",
        lines: [
          "Personal care.",
          "Transport.",
          "Nursing at home.",
          "A worker needs to be with you for these.",
        ],
      },
      {
        title: "Who it is good for",
        lines: [
          "People who live far away.",
          "People who find travel tiring or hard.",
          "People who feel better at home.",
        ],
      },
      {
        title: "What you need",
        lines: [
          "A phone, tablet or computer.",
          "A good connection.",
          "You can use an app you already know.",
          "We can help you set it up.",
        ],
      },
      {
        title: "How to ask",
        lines: [
          "Tell us you would like phone or video support.",
          "You can mix it with visits in person.",
          "You can change your mind at any time.",
        ],
        buttons: [["How to get support", "easy-read-get-support.html"]],
      },
    ],
  },
];

// Full page slug -> its new Easy Read page, for the "also available in Easy Read" strip.
export const EASY_READ_FOR = Object.fromEntries(
  EASY_READ_PAGES.map((p) => [p.full[1].replace(".html", ""), p.file]),
);
