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

// Research fields, each with one sentence on the question studied. Nothing from unposted papers beyond their topic.
export const interests = [
  {
    icon: 'core',
    title: 'Cooperative game theory and fair division',
    text: 'How much of a jointly produced surplus can be shared by need when any group of members is free to leave, and how this depends on the size of the group.',
  },
  {
    icon: 'scale',
    title: 'Welfare and public economics',
    text: 'Fair social objectives when people differ in needs and preferences, including my earlier work on optimal income taxation under financial distress.',
  },
  {
    icon: 'gear',
    title: 'Mechanism design and political economy',
    text: 'How institutions keep members participating over time, and when agreements over shared resources enforce themselves.',
  },
  {
    icon: 'bolt',
    title: 'Energy economics',
    text: 'Energy communities, in which households pool solar power and storage, as a setting where questions of sharing have measurable answers.',
  },
  {
    icon: 'chip',
    title: 'Computational economics',
    text: 'Exact computation and computer-assisted proofs, using integer programming and interval arithmetic, to check theoretical results.',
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
