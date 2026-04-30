import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    // ➕ Add to Cart
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.cartItems.find(i => i.id === item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.cartItems.push({ ...item, quantity: 1 });
      }

      state.totalAmount += item.price;
    },

    // ➖ Remove / Decrement
    removeFromCart: (state, action) => {
      const id = action.payload;
      const item = state.cartItems.find(i => i.id === id);

      if (!item) return; // 🔒 safety check

      if (item.quantity > 1) {
        item.quantity -= 1;
        state.totalAmount -= item.price;
      } else {
        state.cartItems = state.cartItems.filter(i => i.id !== id);
        state.totalAmount -= item.price;
      }
    },

    // 🗑️ Remove item completely
    deleteItem: (state, action) => {
      const id = action.payload;
      const item = state.cartItems.find(i => i.id === id);

      if (!item) return;

      state.totalAmount -= item.price * item.quantity;
      state.cartItems = state.cartItems.filter(i => i.id !== id);
    },

    // 🔄 Clear full cart
    clearCart: (state) => {
      state.cartItems = [];
      state.totalAmount = 0;
    }

  }
});

export const { addToCart, removeFromCart, deleteItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;