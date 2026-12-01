export const NAV_LINKS = [
  { label: 'The home visit', href: '#the-visit' },
  { label: 'Service area', href: '#coverage' },
  { label: 'FAQs', href: '#faq' },
  { label: 'For partners', href: '#partners' },
]

export const HERO = {
  title: ['Blood draws.', 'At home.'],
  kicker: 'Mobile phlebotomy in NY, NJ & CT',
  lede: 'Skip the trip to the lab. A certified Burdier phlebotomist comes to your home, takes time to put you at ease, and delivers your sample to the lab.',
}

export const HOME_VISIT = {
  title: 'A little less to carry.',
  lede: 'Regular lab work can take up a big part of the day. We make it easier for you or someone you care for, from setting a time to getting the sample to the lab.',
  steps: [
    {
      label: 'Schedule',
      icon: 'calendar',
      title: 'Pick a time that fits.',
      body: 'Request an at-home blood draw for yourself or someone you help care for. Our team confirms a time and lets you know what to have ready, including your lab order.',
    },
    {
      label: 'Home visit',
      icon: 'home',
      title: 'Get comfortable at home.',
      body: 'Your phlebotomist arrives with the supplies for your draw. Settle into a comfortable seat, ask any questions, and tell us what would help you feel more at ease.',
    },
    {
      label: 'Lab delivery',
      icon: 'shield',
      title: 'We take it to the lab.',
      body: 'We label and securely package your sample for delivery to the lab on your order. Ask your ordering provider or lab how and when your results will be shared.',
    },
  ],
}

export const COVERAGE = {
  title: ['Stay home.', 'We’ll make the trip.'],
  lede: 'Burdier serves the New York Tri-State Area. Choose your state for the next step.',
  body: 'Share your ZIP code when you request a visit. Our team will confirm whether we can come to your address.',
}

export const FAQ = [
  {
    question: 'What do I need for a home visit?',
    answer: 'Have the lab order from your provider available. Your phlebotomist brings the collection supplies. If you have questions about preparing for a specific test, check the instructions from your ordering provider or lab.',
  },
  {
    question: 'Can I book for someone else?',
    answer: 'Yes. Choose “Someone I care for” when you start a request. You can also call us to talk through scheduling a visit for a loved one.',
  },
  {
    question: 'What if I’m nervous about blood draws?',
    answer: 'Let us know what helps you feel more comfortable. You can ask your phlebotomist to explain what’s happening, request a moment before beginning, or have someone sit with you.',
  },
  {
    question: 'Where does my sample go?',
    answer: 'We deliver your sample to the lab listed on your order. Your lab or ordering provider can tell you how to get your results.',
  },
  {
    question: 'How do I confirm coverage and cost?',
    answer: 'Call (516) 508-1898 with your ZIP code to confirm service availability and ask for a quote for your visit.',
  },
]

export const PARTNERS = {
  title: 'Need visits for a group?',
  lede: 'We work with physician practices, labs, care facilities, employers, and research teams across the Tri-State Area.',
}

export const SERVICES = {
  kicker: 'Services',
  title: 'One partner for every collection setting.',
  lede: "The same trained team, the same safety protocol and the same reliable hand-off to your lab — whether it's one patient at home or a full day onsite.",
  rows: [
    {
      numeral: 'I',
      title: 'Corporate wellness',
      body: 'Onsite blood screening days at your offices, scheduled around shifts so employees lose minutes, not mornings.',
      audience: 'Employers · HR · Benefits',
    },
    {
      numeral: 'II',
      title: 'Clinical research',
      body: 'Decentralized and in-home collection for study participants, processed to protocol and shipped to your central lab.',
      audience: 'Sponsors · CROs · Sites',
    },
    {
      numeral: 'III',
      title: 'Physician & lab partners',
      body: 'Concierge draws for your patients at home or at work, collected against your requisitions and delivered to your lab.',
      audience: 'Practices · Concierge MDs · Labs',
    },
    {
      numeral: 'IV',
      title: 'Care facilities',
      body: 'Routine rounds and STAT draws for residents in senior living, home health and skilled nursing settings.',
      audience: 'Senior living · Home health',
    },
  ],
}

export const PROCESS = {
  kicker: 'Process',
  title: 'From request to result, without friction.',
  steps: [
    { title: 'Scope', body: 'A short call to understand your sites, volumes, tests and lab partner. You receive a written proposal.' },
    { title: 'Schedule', body: 'Your coordinator books appointments or onsite days and confirms each time with participants.' },
    { title: 'Collect', body: 'Certified phlebotomists perform each draw with sterile, single-use supplies and strict safety protocols.' },
    { title: 'Deliver', body: 'Samples are packaged to lab specification and delivered securely, with a documented hand-off.' },
  ],
}

export const STANDARDS = {
  kicker: 'Standards & operations',
  title: 'Built for the scrutiny of a compliance review.',
  lede: 'Procurement and clinical teams need more than a friendly visit. Every engagement runs on documented protocols, so you can account for each sample — where it was drawn, who handled it and when it reached the lab.',
  figures: [
    { figure: '3×', label: 'Faster response time after automating our scheduling and dispatch.', gold: true },
    { figure: '40+', label: 'Staff hours a week returned to patient care, not paperwork.' },
    { figure: '20+', label: 'Years of industry experience behind every draw.' },
  ],
  items: [
    { title: 'Certified phlebotomists', body: 'Trained professionals backed by more than two decades of industry experience.' },
    { title: 'Sterile, single-use supplies', body: 'Fresh equipment for every patient and every draw — no exceptions.' },
    { title: 'Documented chain of custody', body: 'Labeled at collection and tracked through delivery to your laboratory.' },
    { title: 'Privacy-first handling', body: 'Patient information shared only with the people and labs who need it.' },
  ],
}

export const PROGRAMS = {
  kicker: 'Programs',
  title: 'Sized to your volume.',
  lede: 'Start with a single visit or build a standing program. Every option is quoted to your sites, schedule and lab requirements.',
  plans: [
    {
      kicker: 'Individuals',
      name: 'Single visit',
      bestFor: 'For patients and families who need a draw at home.',
      items: ['Booked by phone or online', 'Home visits across NY · NJ · CT', 'Collected against your requisition', 'Delivered to your chosen lab'],
      cta: 'Book a home visit',
      mode: 'patient',
      featured: false,
    },
    {
      kicker: 'Practices & facilities',
      name: 'Recurring rounds',
      bestFor: 'For practices and care settings with steady weekly volume.',
      items: ['Standing weekly or monthly schedule', 'Assigned coordinator', 'Patients’ homes or your facility', 'Monthly visit summary'],
      cta: 'Discuss a program',
      mode: 'org',
      featured: true,
      tag: 'Most requested',
    },
    {
      kicker: 'Employers & research',
      name: 'Enterprise partnership',
      bestFor: 'For employers, sponsors and multi-site networks.',
      items: ['Onsite event days and dedicated calendar', 'Named account coordinator', 'All Tri-State locations', 'Program reporting on your cadence'],
      cta: 'Request a proposal',
      mode: 'org',
      featured: false,
    },
  ],
}
