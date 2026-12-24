import type { categories } from './categories';

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  project: string;
  services: (typeof categories)[number][];
};

export const gallery: GalleryItem[] = [
  { src: '/gallery/placeholder-3.svg', alt: 'Invoice automation dashboard', caption: 'Invoice → Receipt',           project: 'Invoicing', services: ['Workflow Automation'] },
  { src: '/gallery/placeholder-4.svg', alt: 'Financial planning tool',      caption: 'Legacy Financial Planning',   project: 'Legacy',    services: ['Web Application'] },
  { src: '/gallery/placeholder-6.svg', alt: 'Agent orchestration',          caption: 'Agent Orchestration',         project: 'Agents',    services: ['Workflow Automation'] },
];
