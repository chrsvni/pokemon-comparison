import { POKEMON_STAT_ORDER, type PokemonDetail, type PokemonStatName } from '../pokemon/types';
import type { HistoryOutcome } from '../history/types';
import type { ComparisonOutcome, StatComparisonResult, StatWinner } from './types';

export function compareStat(
  statName: PokemonStatName,
  leftValue: number,
  rightValue: number,
): StatComparisonResult {
  let winner: StatWinner = 'draw';
  if (leftValue > rightValue) {
    winner = 'left';
  } else if (rightValue > leftValue) {
    winner = 'right';
  }

  return {
    statName,
    leftValue,
    rightValue,
    winner,
  };
}

export function buildStatComparisons(
  leftPokemon: PokemonDetail,
  rightPokemon: PokemonDetail,
): StatComparisonResult[] {
  const leftMap = new Map(leftPokemon.stats.map((stat) => [stat.name, stat.baseStat]));
  const rightMap = new Map(rightPokemon.stats.map((stat) => [stat.name, stat.baseStat]));

  return POKEMON_STAT_ORDER.map((statName) =>
    compareStat(statName, leftMap.get(statName) ?? 0, rightMap.get(statName) ?? 0),
  );
}

export function calculateComparisonSummary(results: StatComparisonResult[]): {
  leftScore: number;
  rightScore: number;
  outcome: ComparisonOutcome;
} {
  let leftScore = 0;
  let rightScore = 0;

  for (const result of results) {
    if (result.winner === 'left') {
      leftScore += 1;
    } else if (result.winner === 'right') {
      rightScore += 1;
    }
  }

  let outcome: ComparisonOutcome = 'draw';
  if (leftScore > rightScore) {
    outcome = 'left';
  } else if (rightScore > leftScore) {
    outcome = 'right';
  }

  return { leftScore, rightScore, outcome };
}

export function outcomeToHistoryLabels(outcome: ComparisonOutcome): {
  leftOutcome: HistoryOutcome;
  rightOutcome: HistoryOutcome;
} {
  if (outcome === 'left') {
    return { leftOutcome: 'Win', rightOutcome: 'Lose' };
  }
  if (outcome === 'right') {
    return { leftOutcome: 'Lose', rightOutcome: 'Win' };
  }
  return { leftOutcome: 'Draw', rightOutcome: 'Draw' };
}

export function formatPokemonName(name: string): string {
  return name
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
