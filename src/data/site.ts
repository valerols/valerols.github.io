// Everything personal lives here, so the pages never need editing for a change of details.
export const site = {
  name: 'Valer Olimpiu Șuteu',
  initials: 'VȘ',
  role: 'MSc student in Computer Science',
  affiliation: 'Technical University of Cluj-Napoca',
  previously: 'MPhil in Economics, University of Oslo',
  tagline: 'Aspiring economist and computer science enthusiast.',
  intro:
    'Trained as an economist, now studying computer science. I work in economic theory, on how groups share what they create when every member is free to leave, and I settle questions with exact computation as well as proof.',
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

// Research interests, at topic level. Icons are names in src/components/Icon.astro.
export const interests = [
  {
    icon: 'core',
    title: 'Cooperative games and the core',
    text: 'Stable ways to share a joint surplus, when any group of members can walk away and act on its own.',
  },
  {
    icon: 'scale',
    title: 'Fairness and welfare economics',
    text: 'How much room exit rights leave for sharing by need, and how fair social objectives meet individual incentives, from income taxation to cooperatives.',
  },
  {
    icon: 'gear',
    title: 'Mechanism design and institutions',
    text: 'Rules that people will keep: participation over time, self-enforcing agreements, and cooperation over shared resources.',
  },
  {
    icon: 'eye',
    title: 'Information, verification and privacy',
    text: 'Fair allocation when what people claim is private, checking it is costly, and watching them has a price.',
  },
  {
    icon: 'bolt',
    title: 'Energy communities',
    text: 'Households that pool solar power and storage, and what the theory says about how they can share.',
  },
  {
    icon: 'shield',
    title: 'Risk sharing in groups',
    text: 'Informal insurance, cooperatives and other ventures where members pool risk as well as output.',
  },
  {
    icon: 'chip',
    title: 'Computation and verified proofs',
    text: 'Integer programming, interval arithmetic and proof assistants such as Lean, to compute exactly and check what is proved.',
  },
  {
    icon: 'book',
    title: 'Institutions, old and new',
    text: 'Political economy and the design of institutions, including economic puzzles in ancient texts read with modern theory.',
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
