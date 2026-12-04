import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { POKEMON_STAT_ORDER } from '../pokemon/types';
import type { ComparisonHistoryItem, HistoryOutcome, HistoryPokemonStats } from './types';

export const HISTORY_STORAGE_KEY = 'pokemon_comparison_history';

function isValidOutcome(value: unknown): value is HistoryOutcome {
  return value === 'Win' || value === 'Lose' || value === 'Draw';
}

function isValidStats(value: unknown): value is HistoryPokemonStats {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return POKEMON_STAT_ORDER.every(
    (statName) => typeof record[statName] === 'number' && Number.isFinite(record[statName]),
  );
}

function isValidHistoryItem(item: unknown): item is ComparisonHistoryItem {
  if (typeof item !== 'object' || item === null) return false;
  const candidate = item as Record<string, unknown>;

  const hasValidCore =
    typeof candidate.id === 'string' &&
    typeof candidate.leftPokemonName === 'string' &&
    typeof candidate.rightPokemonName === 'string' &&
    isValidOutcome(candidate.leftOutcome) &&
    isValidOutcome(candidate.rightOutcome) &&
    typeof candidate.leftScore === 'number' &&
    typeof candidate.rightScore === 'number' &&
    typeof candidate.createdAt === 'string';

  if (!hasValidCore) return false;

  const hasValidImages =
    (candidate.leftPokemonImage === undefined ||
      candidate.leftPokemonImage === null ||
      typeof candidate.leftPokemonImage === 'string') &&
    (candidate.rightPokemonImage === undefined ||
      candidate.rightPokemonImage === null ||
      typeof candidate.rightPokemonImage === 'string');

  const hasValidStats =
    (candidate.leftStats === undefined || isValidStats(candidate.leftStats)) &&
    (candidate.rightStats === undefined || isValidStats(candidate.rightStats));

  return hasValidImages && hasValidStats;
}

function isValidHistoryList(data: unknown): data is ComparisonHistoryItem[] {
  return Array.isArray(data) && data.every(isValidHistoryItem);
}

function loadHistoryFromStorage(): ComparisonHistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (isValidHistoryList(parsed)) {
      return parsed;
    }

    localStorage.removeItem(HISTORY_STORAGE_KEY);
    return [];
  } catch {
    return [];
  }
}

function saveHistoryToStorage(items: ComparisonHistoryItem[]): void {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Abaikan jika localStorage tidak tersedia atau penuh
  }
}

function clearHistoryStorage(): void {
  try {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
}

export interface HistoryState {
  items: ComparisonHistoryItem[];
}

const initialState: HistoryState = {
  items: loadHistoryFromStorage(),
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    addHistoryItem(state, action: PayloadAction<ComparisonHistoryItem>) {
      state.items.unshift(action.payload);
      saveHistoryToStorage(state.items);
    },
    resetHistory(state) {
      state.items = [];
      clearHistoryStorage();
    },
  },
});

export const { addHistoryItem, resetHistory } = historySlice.actions;

export default historySlice.reducer;
