import { configureStore } from '@reduxjs/toolkit';
import comparisonReducer from '../features/comparison/comparisonSlice';
import historyReducer from '../features/history/historySlice';

export const store = configureStore({
  reducer: {
    comparison: comparisonReducer,
    history: historyReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
