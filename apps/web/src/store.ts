import { configureStore } from '@reduxjs/toolkit';
import authReducer from './redux/slices/authSlice';
import learningReducer from './redux/slices/learningSlice';
import uiReducer from './redux/slices/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    learning: learningReducer,
    ui: uiReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
