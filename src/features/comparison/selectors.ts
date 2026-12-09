import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import { POKEMON_STAT_ORDER } from '../pokemon/types';
import { calculateComparisonSummary } from './utils';

const selectStatResults = (state: RootState) => state.comparison.statResults;

export const selectScores = createSelector([selectStatResults], (statResults) => {
  const { leftScore, rightScore } = calculateComparisonSummary(statResults);
  return { leftScore, rightScore };
});

export const selectActiveStatIndex = (state: RootState): number | null => {
  const { status, statResults } = state.comparison;
  if (status !== 'comparing') return null;
  return statResults.length < POKEMON_STAT_ORDER.length ? statResults.length : null;
};
