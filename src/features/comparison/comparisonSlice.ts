import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ComparisonOutcome, StatComparisonResult } from './types';

export type ComparisonStatus = 'idle' | 'comparing' | 'completed';

export interface ComparisonState {
  leftPokemonName: string | null;
  rightPokemonName: string | null;
  status: ComparisonStatus;
  statResults: StatComparisonResult[];
  outcome: ComparisonOutcome | null;
}

const initialState: ComparisonState = {
  leftPokemonName: null,
  rightPokemonName: null,
  status: 'idle',
  statResults: [],
  outcome: null,
};

function clearComparisonResults(state: ComparisonState): void {
  state.status = 'idle';
  state.statResults = [];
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
      clearComparisonResults(state);
      state.status = 'comparing';
    },
    recordStatResult(state, action: PayloadAction<StatComparisonResult>) {
      state.statResults.push(action.payload);
    },
    finishComparison(state, action: PayloadAction<ComparisonOutcome>) {
      state.status = 'completed';
      state.outcome = action.payload;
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
