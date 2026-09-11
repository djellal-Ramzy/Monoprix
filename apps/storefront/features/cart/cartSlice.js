import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  guestToken: null,
  cartId: null,
  itemsCount: 0,
  isOpen: false,
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setGuestToken: (state, action) => {
      state.guestToken = action.payload;
    },
    setCartId: (state, action) => {
      state.cartId = action.payload;
    },
    setItemsCount: (state, action) => {
      state.itemsCount = action.payload;
    },
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

export const { setGuestToken, setCartId, setItemsCount, openCart, closeCart } = cartSlice.actions;
export default cartSlice.reducer;
