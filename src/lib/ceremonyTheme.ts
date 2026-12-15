export type CeremonySlug = 'nikkah' | 'walima' | 'baraat';

export interface CeremonyTheme {
  slug: CeremonySlug;
  accent: string;
  accentDeep: string;
  accentSoft: string;
  accentBorder: string;
  accentContrast: string;
  label: string;
  gold: string;
  goldBright: string;
  surface: string;
  wash: string;
  ornament: 'mandala' | 'geometric-star' | 'arch';
}

const themes: Record<CeremonySlug, CeremonyTheme> = {
  nikkah: {
    slug: 'nikkah',
    accent: '#702F3D',
    accentDeep: '#2E050B',
    accentSoft: 'rgba(112, 47, 61, 0.1)',
    accentBorder: 'rgba(112, 47, 61, 0.3)',
    accentContrast: '#FFDF73',
    label: '#702F3D',
    gold: '#B5965A',
    goldBright: '#DFBF73',
    surface: '#FCFAF6',
    wash: '#FAF7F2',
    ornament: 'mandala',
  },
  walima: {
    slug: 'walima',
    accent: '#B5965A',
    accentDeep: '#7A5A2E',
    accentSoft: 'rgba(181, 150, 90, 0.12)',
    accentBorder: 'rgba(181, 150, 90, 0.4)',
    accentContrast: '#FFFDF8',
    label: '#8A6A32',
    gold: '#B5965A',
    goldBright: '#DFBF73',
    surface: '#FFFDF8',
    wash: '#F7EFDF',
    ornament: 'mandala',
  },
  baraat: {
    slug: 'baraat',
    accent: '#702F3D',
    accentDeep: '#4A1B26',
    accentSoft: 'rgba(112, 47, 61, 0.1)',
    accentBorder: 'rgba(112, 47, 61, 0.32)',
    accentContrast: '#FFDF73',
    label: '#702F3D',
    gold: '#B5965A',
    goldBright: '#DFBF73',
    surface: '#FCFAF6',
    wash: '#FBF3EF',
    ornament: 'arch',
  },
};

export function getCeremonyTheme(slug: string): CeremonyTheme {
  if (slug === 'walima' || slug === 'baraat') {
    return themes[slug];
  }
  return themes.nikkah;
}

export function ceremonyCssVars(theme: CeremonyTheme): Record<string, string> {
  return {
    '--ceremony-accent': theme.accent,
    '--ceremony-accent-deep': theme.accentDeep,
    '--ceremony-accent-soft': theme.accentSoft,
    '--ceremony-accent-border': theme.accentBorder,
    '--ceremony-accent-contrast': theme.accentContrast,
    '--ceremony-label': theme.label,
    '--ceremony-surface': theme.surface,
    '--ceremony-wash': theme.wash,
    '--ceremony-gold': theme.gold,
    '--ceremony-gold-bright': theme.goldBright,
  };
}
