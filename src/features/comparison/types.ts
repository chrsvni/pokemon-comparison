import type { PokemonStatName } from '../pokemon/types';

export type ComparisonSide = 'left' | 'right';
export type StatWinner = ComparisonSide | 'draw';
export type ComparisonOutcome = StatWinner;

export interface StatComparisonResult {
  statName: PokemonStatName;
  leftValue: number;
  rightValue: number;
  winner: StatWinner;
}
