import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import playerReducer from './playerSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    player: playerReducer,
  },
});

export default store;