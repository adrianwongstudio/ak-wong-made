export type Era = {
  key: 'Consulting Life' | 'Startup Life' | 'University';
  years: string;
  slug: string;
};

export const eras: Era[] = [
  { key: 'Consulting Life', years: '2026 →',    slug: 'consulting-life' },
  { key: 'Startup Life',    years: '2016–2026', slug: 'startup-life' },
  { key: 'University',      years: '2009–2016', slug: 'university' },
];

/** Era for a year, used when an entry does not set one. */
export function eraFor(year: number): Era['key'] {
  if (year >= 2026) return 'Consulting Life';
  if (year >= 2016) return 'Startup Life';
  return 'University';
}
