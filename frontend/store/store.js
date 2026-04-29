import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import giftBoxReducer from './giftBoxSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    giftBox: giftBoxReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});
