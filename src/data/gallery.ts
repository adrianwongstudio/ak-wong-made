export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  project: string;
  services: ('Automation' | 'Website' | 'Web App')[];
};

export const gallery: GalleryItem[] = [
  { src: '/gallery/placeholder-3.svg', alt: 'Invoice automation dashboard', caption: 'Invoice → Receipt',           project: 'Invoicing', services: ['Automation'] },
  { src: '/gallery/placeholder-4.svg', alt: 'Financial planning tool',      caption: 'Legacy Financial Planning',   project: 'Legacy',    services: ['Web App'] },
  { src: '/gallery/placeholder-6.svg', alt: 'Agent orchestration',          caption: 'Agent Orchestration',         project: 'Agents',    services: ['Automation'] },
];
