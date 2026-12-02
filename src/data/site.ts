// Everything personal lives here, so the pages never need editing for a change of details.
export const site = {
  name: 'Valer Olimpiu Șuteu',
  initials: 'VȘ',
  role: 'MSc student in Computer Science',
  affiliation: 'Technical University of Cluj-Napoca',
  previously: 'MPhil in Economics, University of Oslo',
  tagline: 'Aspiring economist and computer science enthusiast.',
  intro:
    'I am an MSc student in Computer Science at the Technical University of Cluj-Napoca. I hold an MPhil in Economics from the University of Oslo, where I was a research assistant on two ERC-funded projects. My research is in economic theory, mainly cooperative game theory and fair division, with applications to energy communities and cooperatives.',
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

// Research agenda shown above the interests. Questions and methods only: no mechanism or result from an unposted paper.
export const agenda =
  'My research asks how far fairness can go when people are free to leave, and how institutions can be designed when outcomes are hard to describe, verify or enforce. I answer these questions with theorems: existence and duality results, sharp asymptotics for large economies, and computer-assisted proofs where analysis alone does not close the argument.';

// Research interests, each with the question and the method. Nothing from unposted papers beyond their topic.
export const interests = [
  {
    icon: 'core',
    title: 'Cooperative games and the limits of redistribution',
    text: 'Which divisions of a joint surplus survive the threat of every coalition leaving, and how much room do they leave for sharing by need? I characterise this room through linear programming duality and the geometry of the core.',
  },
  {
    icon: 'curve',
    title: 'Random games and asymptotics',
    text: 'In large economies the set of stable divisions can change abruptly as the number of members grows. I locate these thresholds and derive exact rates with concentration inequalities and second-moment methods.',
  },
  {
    icon: 'scale',
    title: 'Normative economics',
    text: 'Fairness criteria for people who differ in needs and preferences, from the axiomatic foundations of social welfare functions to their use in the design of income taxation.',
  },
  {
    icon: 'gear',
    title: 'Contracts, information and institutions',
    text: 'What can be agreed when outcomes are hard to describe, claims are costly to verify and any party can walk away? I study how these frictions shape the rules that are feasible and the rules that are chosen.',
  },
  {
    icon: 'shield',
    title: 'Political economy of shared resources',
    text: 'Cooperation, conservation and emergency reserves when governments cannot commit, building on my research assistance on the economics and politics of conservation.',
  },
  {
    icon: 'chip',
    title: 'Computation as proof',
    text: 'Exact integer programming and interval arithmetic certify the numerical steps of my proofs, and I use the Lean proof assistant to check arguments. Energy communities, where households pool solar power and storage, are my main application.',
  },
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
