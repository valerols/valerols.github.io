// One entry per paper. Status decides the section; links appear only when given.
export type Paper = {
  title: string;
  status: 'working' | 'progress' | 'published';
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
];
