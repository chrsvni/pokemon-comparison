import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { POKEMON_STAT_ORDER } from '../pokemon/types';
import type { ComparisonOutcome, StatComparisonResult } from './types';

export type ComparisonStatus = 'idle' | 'comparing' | 'completed';

export interface ComparisonState {
  leftPokemonName: string | null;
  rightPokemonName: string | null;
  status: ComparisonStatus;
  statResults: StatComparisonResult[];
  activeStatIndex: number | null;
  leftScore: number;
  rightScore: number;
  outcome: ComparisonOutcome | null;
}

const initialState: ComparisonState = {
  leftPokemonName: null,
  rightPokemonName: null,
  status: 'idle',
  statResults: [],
  activeStatIndex: null,
  leftScore: 0,
  rightScore: 0,
  outcome: null,
};

function clearComparisonResults(state: ComparisonState): void {
  state.status = 'idle';
  state.statResults = [];
  state.activeStatIndex = null;
  state.leftScore = 0;
  state.rightScore = 0;
  state.outcome = null;
}

const comparisonSlice = createSlice({
  name: 'comparison',
  initialState,
  reducers: {
    selectLeftPokemon(state, action: PayloadAction<string | null>) {
      state.leftPokemonName = action.payload;
      clearComparisonResults(state);
    },
    selectRightPokemon(state, action: PayloadAction<string | null>) {
      state.rightPokemonName = action.payload;
      clearComparisonResults(state);
    },
    startComparison(state) {
      state.status = 'comparing';
      state.statResults = [];
      state.activeStatIndex = 0;
      state.leftScore = 0;
      state.rightScore = 0;
      state.outcome = null;
    },
    recordStatResult(state, action: PayloadAction<StatComparisonResult>) {
      state.statResults.push(action.payload);
      if (action.payload.winner === 'left') {
        state.leftScore += 1;
      } else if (action.payload.winner === 'right') {
        state.rightScore += 1;
      }

      const nextIndex = state.statResults.length;
      state.activeStatIndex = nextIndex < POKEMON_STAT_ORDER.length ? nextIndex : null;
    },
    finishComparison(
      state,
      action: PayloadAction<{
        leftScore: number;
        rightScore: number;
        outcome: ComparisonOutcome;
      }>,
    ) {
      state.status = 'completed';
      state.activeStatIndex = null;
      state.leftScore = action.payload.leftScore;
      state.rightScore = action.payload.rightScore;
      state.outcome = action.payload.outcome;
    },
    resetSelection() {
      return initialState;
    },
  },
});

export const {
  selectLeftPokemon,
  selectRightPokemon,
  startComparison,
  recordStatResult,
  finishComparison,
  resetSelection,
} = comparisonSlice.actions;

export default comparisonSlice.reducer;
