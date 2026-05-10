import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, CartState } from '../types/cartTypes';

const initialState: CartState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Omit<CartItem, 'quantity'>>) {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item.id === newItem.id);

      if (!existingItem) {
        state.totalPrice += newItem.price;
        state.totalQuantity++;
        state.items.push({ ...newItem, quantity: 1 });
      } else {
        state.totalPrice += newItem.price;
        existingItem.quantity++;
      }
    },

    removeItem(state, action: PayloadAction<CartItem['id']>) {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id === id);
      if (!existingItem) return;

      if (existingItem.quantity === 1) {
        state.items = state.items.filter((item) => item.id !== id);
        state.totalQuantity--;
        state.totalPrice -= existingItem.price;
      } else {
        state.totalPrice -= existingItem.price;
        existingItem.quantity--;
      }
    },

    increaseItem(state, action: PayloadAction<CartItem['id']>) {
      const id = action.payload;
      const existingItem = state.items.find((item) => item.id === id);
      if (!existingItem) {
        return;
      } else {
        existingItem.quantity++;
        state.totalPrice += existingItem.price;
      }
    },

    clearCart(state) {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

export const { addItem, removeItem, increaseItem, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
