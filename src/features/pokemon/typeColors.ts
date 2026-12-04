export interface PokemonTypeTheme {
  accent: string;
  pillBg: string;
  haloTop: string;
  iconColor: string;
}

const DARK_ICON = '#08243C';
const LIGHT_ICON = '#FFFFFF';

const TYPE_THEMES: Record<string, PokemonTypeTheme> = {
  electric: {
    accent: '#FFDA27',
    pillBg: '#C99F00',
    haloTop: 'rgba(255, 218, 39, 0.36)',
    iconColor: DARK_ICON,
  },
  fire: {
    accent: '#F48F49',
    pillBg: '#C56F31',
    haloTop: 'rgba(244, 143, 73, 0.36)',
    iconColor: LIGHT_ICON,
  },
  water: {
    accent: '#38BDF8',
    pillBg: '#2C7BA1',
    haloTop: 'rgba(56, 189, 248, 0.34)',
    iconColor: DARK_ICON,
  },
  grass: {
    accent: '#4ADE80',
    pillBg: '#3D8A5A',
    haloTop: 'rgba(74, 222, 128, 0.32)',
    iconColor: DARK_ICON,
  },
  dragon: {
    accent: '#818CF8',
    pillBg: '#575FA3',
    haloTop: 'rgba(129, 140, 248, 0.36)',
    iconColor: LIGHT_ICON,
  },
  ice: {
    accent: '#67E8F9',
    pillBg: '#3F8C99',
    haloTop: 'rgba(103, 232, 249, 0.34)',
    iconColor: DARK_ICON,
  },
  fighting: {
    accent: '#F87171',
    pillBg: '#9E4B4B',
    haloTop: 'rgba(248, 113, 113, 0.34)',
    iconColor: LIGHT_ICON,
  },
  poison: {
    accent: '#C084FC',
    pillBg: '#7A549E',
    haloTop: 'rgba(192, 132, 252, 0.34)',
    iconColor: DARK_ICON,
  },
  ground: {
    accent: '#E2B46E',
    pillBg: '#8F7347',
    haloTop: 'rgba(226, 180, 110, 0.34)',
    iconColor: DARK_ICON,
  },
  flying: {
    accent: '#93C5FD',
    pillBg: '#5A789C',
    haloTop: 'rgba(147, 197, 253, 0.34)',
    iconColor: DARK_ICON,
  },
  psychic: {
    accent: '#F472B6',
    pillBg: '#9E4A76',
    haloTop: 'rgba(244, 114, 182, 0.34)',
    iconColor: DARK_ICON,
  },
  bug: {
    accent: '#A3E635',
    pillBg: '#6B912D',
    haloTop: 'rgba(163, 230, 53, 0.32)',
    iconColor: DARK_ICON,
  },
  rock: {
    accent: '#D4B97B',
    pillBg: '#85744E',
    haloTop: 'rgba(212, 185, 123, 0.34)',
    iconColor: DARK_ICON,
  },
  ghost: {
    accent: '#A78BFA',
    pillBg: '#635399',
    haloTop: 'rgba(167, 139, 250, 0.34)',
    iconColor: LIGHT_ICON,
  },
  dark: {
    accent: '#94A3B8',
    pillBg: '#4E5969',
    haloTop: 'rgba(148, 163, 184, 0.32)',
    iconColor: DARK_ICON,
  },
  steel: {
    accent: '#CBD5E1',
    pillBg: '#6A7887',
    haloTop: 'rgba(203, 213, 225, 0.32)',
    iconColor: DARK_ICON,
  },
  fairy: {
    accent: '#F9A8D4',
    pillBg: '#A16284',
    haloTop: 'rgba(249, 168, 212, 0.34)',
    iconColor: DARK_ICON,
  },
  normal: {
    accent: '#E2E8F0',
    pillBg: '#7A8594',
    haloTop: 'rgba(226, 232, 240, 0.28)',
    iconColor: DARK_ICON,
  },
};

const DEFAULT_LEFT_THEME: PokemonTypeTheme = TYPE_THEMES.electric;
const DEFAULT_RIGHT_THEME: PokemonTypeTheme = TYPE_THEMES.fire;

export function getPokemonTypeTheme(
  typeName: string | undefined,
  fallbackSide: 'left' | 'right' = 'left',
): PokemonTypeTheme {
  if (!typeName) {
    return fallbackSide === 'left' ? DEFAULT_LEFT_THEME : DEFAULT_RIGHT_THEME;
  }
  return (
    TYPE_THEMES[typeName.toLowerCase()] ??
    (fallbackSide === 'left' ? DEFAULT_LEFT_THEME : DEFAULT_RIGHT_THEME)
  );
}
