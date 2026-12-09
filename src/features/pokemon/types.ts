export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export const POKEMON_STAT_ORDER = [
  'hp',
  'attack',
  'defense',
  'special-attack',
  'special-defense',
  'speed',
] as const;

export type PokemonStatName = (typeof POKEMON_STAT_ORDER)[number];

export const STAT_LABELS: Record<PokemonStatName, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Attack',
  'special-defense': 'Sp. Defense',
  speed: 'Speed',
};

export interface PokemonStatResponse {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonTypeResponse {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonSpritesResponse {
  front_default: string | null;
  other?: {
    'official-artwork'?: {
      front_default: string | null;
    };
    home?: {
      front_default: string | null;
    };
  };
}

export interface PokemonDetailResponse {
  id: number;
  name: string;
  stats: PokemonStatResponse[];
  types: PokemonTypeResponse[];
  sprites: PokemonSpritesResponse;
}

export interface PokemonStat {
  name: PokemonStatName;
  baseStat: number;
}

export interface PokemonDetail {
  id: number;
  name: string;
  image: string | null;
  types: string[];
  stats: PokemonStat[];
}
