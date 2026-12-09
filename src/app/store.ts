import { configureStore } from '@reduxjs/toolkit';
import comparisonReducer from '../features/comparison/comparisonSlice';
import historyReducer from '../features/history/historySlice';
import { loadHistoryFromStorage, saveHistoryToStorage } from '../features/history/historyStorage';

export const store = configureStore({
  reducer: {
    comparison: comparisonReducer,
    history: historyReducer,
  },
  preloadedState: {
    history: { items: loadHistoryFromStorage() },
  },
});

let previousHistoryItems = store.getState().history.items;

store.subscribe(() => {
  const currentHistoryItems = store.getState().history.items;
  if (currentHistoryItems === previousHistoryItems) return;

  previousHistoryItems = currentHistoryItems;
  saveHistoryToStorage(currentHistoryItems);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
