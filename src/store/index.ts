import { configureStore, combineReducers } from '@reduxjs/toolkit';
import learningReducer from './slices/learningSlice';
import gamificationReducer from './slices/gamificationSlice';

const rootReducer = combineReducers({
  learning: learningReducer,
  gamification: gamificationReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['learning/fetchLearning/fulfilled', 'gamification/fetchGamification/fulfilled'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
