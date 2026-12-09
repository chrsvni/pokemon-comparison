import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ComparisonHistoryItem } from './types';

export interface HistoryState {
  items: ComparisonHistoryItem[];
}

const initialState: HistoryState = {
  items: [],
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    addHistoryItem(state, action: PayloadAction<ComparisonHistoryItem>) {
      state.items.unshift(action.payload);
    },
    resetHistory(state) {
      state.items = [];
    },
  },
});

export const { addHistoryItem, resetHistory } = historySlice.actions;

export default historySlice.reducer;
