// Everything personal lives here, so the pages never need editing for a change of details.

export const site = {
  name: 'Valer Olimpiu Șuteu',
  initials: 'VȘ',
  role: 'MSc student in Computer Science',
  affiliation: 'Technical University of Cluj-Napoca',
  previously: 'MPhil in Economics, University of Oslo',
  
  intro:
    'Currently an MSc student in Computer Science at the Technical University of Cluj-Napoca, I also hold a research-oriented MPhil in Economics, as well as an MBA and a BSc. I have worked as a research assistant at Plymouth State University in the United States, and later on two ERC-funded projects at the University of Oslo. My recent work spans cooperative game theory, normative economics, mechanism design and beyond.',
  links: [
    { label: 'ORCID', href: 'https://orcid.org/0009-0006-7855-0397' },
    { label: 'GitHub', href: 'https://github.com/valerols' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/valerols/' },
  ],
  // Postal address shown in the contact section (from ac.utcluj.ro, 2 December 2026).
  address: [
    'Faculty of Automation and Computer Science',
    'Technical University of Cluj-Napoca',
    'Str. George Barițiu 26–28',
    '400027 Cluj-Napoca, Romania',
  ],
  // Contact form backend. Empty: the form is shown but disabled. See README.md.
  formEndpoint: 'https://valerols-contact.valerols.workers.dev',
  // Cloudflare Turnstile site key (public by design). Empty: no challenge widget.
  turnstileSiteKey: '0x4AAAAAAGkVwWcOX0IbhJdF',
};

// The sections of the one-page site, in order. Each `label` is both the section's heading and its link in the top bar.
export const sections = [
  { id: 'papers', label: 'Working papers' },
  { id: 'publications', label: 'Publications' },
  { id: 'interests', label: 'Interests' },
  { id: 'path', label: 'Academic Background' },
  { id: 'leisure', label: 'Leisure' },
  { id: 'contact', label: 'Contact' },
] as const;

// The game in the Leisure section. The build lives in public/fort/ (see docs/fort-web-notes.md); its page text is
// src/content/fort-readme.md.
export const game = {
  line: 'Take a short break to defend the fort and guard the strait.',
  title: 'The Fort in the Strait',
  src: 'fort/play.html',
  size: 'about 52 MB',
};
export const sectionLabel = (id: (typeof sections)[number]['id']) => sections.find((x) => x.id === id)!.label;

// Research interests at the most general level: no concrete application, mechanism or result from unposted work.
export const interests = [
  { icon: 'core', title: 'Cooperative games and coalitions', text: 'Stability, exit and the division of jointly created value.' },
  { icon: 'scale', title: 'Normative economics and social choice', text: 'Fairness, needs, rights and responsibility in the evaluation of allocations and institutions.' },
  { icon: 'eye', title: 'Mechanism design and information', text: 'Implementation when information is private, verification is costly or outcomes are hard to describe.' },
  { icon: 'gear', title: 'Political economy and institutions', text: 'Commitment, capture, rules and discretion, and self-enforcing agreements.' },
  { icon: 'bank', title: 'Macroeconomics and finance', text: 'Property rights, money, credit and crises, and the institutions that govern them.' },
  { icon: 'building', title: 'Public economics', text: 'Redistribution and optimal taxation when people differ in ability, needs or preferences.' },
  { icon: 'curve', title: 'Probability, asymptotics and econometric theory', text: 'Limit theorems for scaling, Monte Carlo simulation, identification and inference for quantities pinned down by optimisation.' },
  { icon: 'chip', title: 'Computational economics', text: 'Exact computation, numerical analysis, efficient algorithms, and simulation.' },
  { icon: 'book', title: 'History', text: 'Historical events and economic institutions seen through a modern economic theory lens, relevant today.' },
];

// The academic path, newest first: degrees with the year awarded, the exchange by its semester, research positions with
// their years. `kind` labels each entry; `detail` is a small line under it (a list gives one line each), shown when the entry unfolds.
// The timeline under Academic Background. A `detail` line may contain links written as <a href="…">…</a>.
export const path = [
  {
    when: 'expected 2027', kind: 'degree', what: 'MSc in Computer Science',
    where: 'Faculty of Automation and Computer Science, Technical University of Cluj-Napoca. Cluj-Napoca, Romania',
  },
  {
    when: '2025', kind: 'degree', what: 'Postgraduate programme in Applied Computer Science',
    where: 'Technical University of Cluj-Napoca. Cluj-Napoca, Romania',
  },
  {
    when: '2019 – 2021', kind: 'research', what: 'Research assistant, Department of Economics',
    where: 'University of Oslo. Oslo, Norway',
    detail: 'Two ERC-funded projects: <a href="https://www.sv.uio.no/econ/english/research/projects/esop-completed-projects/conservation">The Economics and Politics of Conservation</a> (Bård Harstad) and <a href="https://www.sv.uio.no/econ/english/research/projects/esop-completed-projects/valured/">VALURED</a> (Paolo Piacquadio)',
  },
  {
    when: '2020', kind: 'degree', what: 'MPhil in Economics (research)',
    where: 'University of Oslo. Oslo, Norway',
    detail: ['Scholarship for Advanced Methods and Research', 'Master thesis: ‘Financial distress, labor supply and optimal income taxation’'],
  },
  {
    when: 'spring 2018', kind: 'exchange', what: 'Erasmus Exchange Scholarship',
    where: 'Universitat Pompeu Fabra. Barcelona, Spain',
  },
  {
    when: '2013', kind: 'degree', what: 'MBA',
    where: 'Plymouth State University. Plymouth, New Hampshire, United States',
    detail: ['General Management, International Business, Investment and Finance', 'Delta Mu Delta honor society, Theta Sigma chapter'],
  },
  {
    when: '2011 – 2013', kind: 'research', what: 'Research assistant',
    where: 'Plymouth State University. Plymouth, New Hampshire, United States',
    detail: 'For Robyn E. Parker, Redesigning Courses for Online Delivery (Emerald, 2013)',
  },
  {
    when: '2011', kind: 'degree', what: 'BSc in Economics and International Business',
    where: 'Faculty of Economics and Business Administration, Babeș-Bolyai University. Cluj-Napoca, Romania',
    detail: ['Summer school at the University of Warsaw', 'Final thesis: ‘External Macroeconomic Equilibrium in Romania and Poland’'],
  },
];
