// One entry per paper. Status decides the section; links appear only when given.
export type Paper = {
  title: string;
  status: 'working' | 'published';
  note?: string;
  abstract?: string;
  links?: { label: string; href: string }[];
};

export const papers: Paper[] = [
  {
    title: 'Pooling Surplus in the Core: Exit Rights and Room for Fairness',
    status: 'working',
    note: 'Draft available on request.',
  },
  // TEST ENTRIES: remove all three before adding real papers.
  { title: 'TEST paper one (remove)', status: 'working', abstract: 'This is a placeholder abstract used only to test how abstracts unfold on the site. This is a placeholder abstract used only to test how abstracts unfold on the site. This is a placeholder abstract used only to test how abstracts unfold on the site. This is a placeholder abstract used only to test how abstracts unfold on the site.' },
  { title: 'TEST paper two (remove)', status: 'working', abstract: 'This is a placeholder abstract used only to test how abstracts unfold on the site. This is a placeholder abstract used only to test how abstracts unfold on the site. This is a placeholder abstract used only to test how abstracts unfold on the site. This is a placeholder abstract used only to test how abstracts unfold on the site.' },
  { title: 'TEST publication (remove)', status: 'published', note: 'Coming soon.', abstract: 'This is a placeholder abstract used only to test how abstracts unfold on the site. This is a placeholder abstract used only to test how abstracts unfold on the site. This is a placeholder abstract used only to test how abstracts unfold on the site.' },
];
