import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type CartState = {
  guestToken: string | null;
  cartId: string | null;
  itemsCount: number;
  isOpen: boolean;
};

const initialState: CartState = {
  guestToken: null,
  cartId: null,
  itemsCount: 0,
  isOpen: false,
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setGuestToken: (state, action: PayloadAction<string | null>) => {
      state.guestToken = action.payload;
    },
    setCartId: (state, action: PayloadAction<string | null>) => {
      state.cartId = action.payload;
    },
    setItemsCount: (state, action: PayloadAction<number>) => {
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
