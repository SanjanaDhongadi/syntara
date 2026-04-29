import { createSlice } from '@reduxjs/toolkit';

// Load persisted state from localStorage
function loadState(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* ignore */ }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    favorites: [],
    _hydrated: false,
  },
  reducers: {
    hydrateCart(state) {
      if (!state._hydrated) {
        state.items = loadState('syntara-cart', []);
        state.favorites = loadState('syntara-favorites', []);
        state._hydrated = true;
      }
    },
    addItem(state, action) {
      const product = action.payload;
      if (!state.items.find((p) => p.id === product.id)) {
        state.items.push({ ...product, quantity: 1 });
        saveState('syntara-cart', state.items);
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload);
      saveState('syntara-cart', state.items);
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((p) => p.id === id);
      if (item && quantity > 0) {
        item.quantity = quantity;
        saveState('syntara-cart', state.items);
      }
    },
    clearCart(state) {
      state.items = [];
      saveState('syntara-cart', []);
    },
    toggleFavorite(state, action) {
      const product = action.payload;
      const idx = state.favorites.findIndex((p) => p.id === product.id);
      if (idx >= 0) {
        state.favorites.splice(idx, 1);
      } else {
        state.favorites.push(product);
      }
      saveState('syntara-favorites', state.favorites);
    },
    clearFavorites(state) {
      state.favorites = [];
      saveState('syntara-favorites', []);
    },
  },
});

export const {
  hydrateCart,
  addItem,
  removeItem,
  updateQuantity,
  clearCart,
  toggleFavorite,
  clearFavorites,
} = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => state.cart.items.reduce((sum, item) => sum + (item.quantity || 1), 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
export const selectIsInCart = (id) => (state) => state.cart.items.some((p) => p.id === id);
export const selectFavorites = (state) => state.cart.favorites;
export const selectIsFavorite = (id) => (state) => state.cart.favorites.some((p) => p.id === id);

export default cartSlice.reducer;
