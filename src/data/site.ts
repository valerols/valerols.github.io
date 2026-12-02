// Everything personal lives here, so the pages never need editing for a change of details.
export const site = {
  name: 'Valer Olimpiu Șuteu',
  initials: 'VȘ',
  role: 'MSc student in Computer Science',
  affiliation: 'Technical University of Cluj-Napoca',
  previously: 'MPhil in Economics, University of Oslo',
  tagline: 'Aspiring economist. Computer science enthusiast.',
  intro:
    'I am an MSc student in Computer Science at the Technical University of Cluj-Napoca. I hold an MPhil in Economics from the University of Oslo, where I was a research assistant on two ERC-funded projects. My research is in economic theory, mainly cooperative game theory, normative economics and mechanism design.',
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
  formEndpoint: '',
  // Cloudflare Turnstile site key (public by design). Empty: no challenge widget.
  turnstileSiteKey: '',
};

// Research agenda shown above the interests, at the most general level: fields and methods only.
export const agenda =
  'My research is evolving, yet is grounded in traditional economic theory. I study how coalitions divide what they generate together, how fairness can be evaluated, and which institutions can sustain good outcomes under frictions, private information or limited commitment. My methods are proofs, asymptotic analysis and exact computation.';

// Research interests at the most general level: no concrete application, mechanism or result from unposted work.
export const interests = [
  { icon: 'core', title: 'Cooperative games and coalitions', text: 'Stability, exit and the division of jointly created value.' },
  { icon: 'scale', title: 'Normative economics and social choice', text: 'Fairness, needs, rights and responsibility in the evaluation of allocations and institutions.' },
  { icon: 'eye', title: 'Mechanism design and information', text: 'Implementation when information is private, verification is costly or outcomes are hard to describe.' },
  { icon: 'gear', title: 'Political economy and institutions', text: 'Commitment, capture, rules and discretion, and agreements that enforce themselves.' },
  { icon: 'bank', title: 'Macroeconomics and finance', text: 'Property rights, money, credit and crises, and the institutions that govern them.' },
  { icon: 'building', title: 'Public economics', text: 'Redistribution and optimal taxation when people differ in ability, needs or preferences.' },
  { icon: 'curve', title: 'Probability, asymptotics and econometric theory', text: 'Limit theorems for large economies, and inference for quantities defined by optimisation.' },
  { icon: 'chip', title: 'Computational economics', text: 'Exact computation, numerical analysis, efficient algorythms, and computer-assisted proof.' },
  { icon: 'book', title: 'Economic institutions in ancient texts', text: 'Old institutions seen through a modern economic theory lens.' },
];

// The academic path, newest first: degrees with the year awarded, the exchange by its semester, research positions with
// their years. `kind` labels each entry; `detail` is a small line under it.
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
    detail: 'Two ERC-funded projects: The Economics and Politics of Conservation (Bård Harstad) and VALURED (Paolo Piacquadio)',
  },
  {
    when: '2020', kind: 'degree', what: 'MPhil in Economics (research)',
    where: 'University of Oslo. Oslo, Norway',
    detail: 'Scholarship for Advanced Methods and Research',
  },
  {
    when: 'spring 2018', kind: 'exchange', what: 'Erasmus exchange semester',
    where: 'Universitat Pompeu Fabra. Barcelona, Spain',
  },
  {
    when: '2013', kind: 'degree', what: 'MBA',
    where: 'Plymouth State University. Plymouth, New Hampshire, United States',
    detail: 'Specializations in General Management, International Business, and Investment and Finance · Delta Mu Delta honor society, Theta Sigma chapter',
  },
  {
    when: '2011 – 2013', kind: 'research', what: 'Research assistant',
    where: 'Plymouth State University. Plymouth, New Hampshire, United States',
    detail: 'For Robyn E. Parker, Redesigning Courses for Online Delivery (Emerald, 2013)',
  },
  {
    when: '2011', kind: 'degree', what: 'BSc in Economics and International Business',
    where: 'Faculty of Economics and Business Administration, Babeș-Bolyai University. Cluj-Napoca, Romania',
  },
];
