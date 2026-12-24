export type Era = {
  key: 'Consulting' | 'Startups' | 'University';
  years: string;
  slug: string;
};

export const eras: Era[] = [
  { key: 'Consulting', years: '2026 →',    slug: 'consulting' },
  { key: 'Startups',   years: '2016–2026', slug: 'startups' },
  { key: 'University', years: '2009–2016', slug: 'university' },
];

/** Era for a year, used when an entry does not set one. */
export function eraFor(year: number): Era['key'] {
  if (year >= 2026) return 'Consulting';
  if (year >= 2016) return 'Startups';
  return 'University';
}
