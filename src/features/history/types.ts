import type { PokemonStatName } from '../pokemon/types';

export type HistoryOutcome = 'Win' | 'Lose' | 'Draw';

export type HistoryPokemonStats = Record<PokemonStatName, number>;

export interface ComparisonHistoryItem {
  id: string;
  leftPokemonName: string;
  rightPokemonName: string;
  leftPokemonImage?: string | null;
  rightPokemonImage?: string | null;
  leftStats?: HistoryPokemonStats;
  rightStats?: HistoryPokemonStats;
  leftOutcome: HistoryOutcome;
  rightOutcome: HistoryOutcome;
  leftScore: number;
  rightScore: number;
  createdAt: string;
}
