export type Service = {
  title: string;
  body: string;
  recently?: string;
};

export const services: Service[] = [
  {
    title: 'Web Applications',
    body: "Websites your team can edit, internal tools, and small products. Built to be understood, with no lock-in.",
    recently: 'Recently: a website for Burnaby Entrepreneurs Toastmasters, with guest sign-up and a member login.',
  },
  {
    title: 'Data Analytics',
    body: "Dashboards that answer the question you actually have. One page instead of a dozen tabs, updated on a schedule.",
    recently: 'Recently: a dashboard showing every club in Toastmasters District 21 at a glance.',
  },
  {
    title: 'Workflow Automation',
    body: "Agents and pipelines that take over repetitive work: invoicing, triage, reporting, research. Wired into the tools you already use.",
    recently: 'Recently: cut a 6-hour invoicing loop to under 4 minutes.',
  },
];
