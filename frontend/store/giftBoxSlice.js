import { createSlice } from '@reduxjs/toolkit';
import { ribbonColors, boxOptions } from '@/lib/products';

const giftBoxSlice = createSlice({
  name: 'giftBox',
  initialState: {
    step: 1,
    selectedBox: null,
    selectedItems: [],
    recipientName: '',
    note: '',
    ribbonColor: ribbonColors[0],
    orderPlaced: false,
  },
  reducers: {
    setStep(state, action) {
      state.step = action.payload;
    },
    selectBox(state, action) {
      state.selectedBox = action.payload;
      state.selectedItems = [];
    },
    toggleItem(state, action) {
      const product = action.payload;
      const idx = state.selectedItems.findIndex((i) => i.id === product.id);
      if (idx >= 0) {
        state.selectedItems.splice(idx, 1);
      } else {
        const maxItems = state.selectedBox ? state.selectedBox.maxItems : 0;
        if (state.selectedItems.length < maxItems) {
          state.selectedItems.push(product);
        }
      }
    },
    setRecipientName(state, action) {
      state.recipientName = action.payload;
    },
    setNote(state, action) {
      state.note = action.payload;
    },
    setRibbonColor(state, action) {
      state.ribbonColor = action.payload;
    },
    setOrderPlaced(state, action) {
      state.orderPlaced = action.payload;
    },
    resetGiftBox(state) {
      state.step = 1;
      state.selectedBox = null;
      state.selectedItems = [];
      state.recipientName = '';
      state.note = '';
      state.ribbonColor = ribbonColors[0];
      state.orderPlaced = false;
    },
  },
});

export const {
  setStep,
  selectBox,
  toggleItem,
  setRecipientName,
  setNote,
  setRibbonColor,
  setOrderPlaced,
  resetGiftBox,
} = giftBoxSlice.actions;

// Selectors
export const selectGiftBoxStep = (state) => state.giftBox.step;
export const selectSelectedBox = (state) => state.giftBox.selectedBox;
export const selectSelectedItems = (state) => state.giftBox.selectedItems;
export const selectGiftBoxTotal = (state) =>
  state.giftBox.selectedItems.reduce((sum, item) => sum + item.price, 0);
export const selectIsItemSelected = (id) => (state) =>
  state.giftBox.selectedItems.some((i) => i.id === id);
export const selectRecipientName = (state) => state.giftBox.recipientName;
export const selectGiftBoxNote = (state) => state.giftBox.note;
export const selectRibbonColor = (state) => state.giftBox.ribbonColor;
export const selectOrderPlaced = (state) => state.giftBox.orderPlaced;
export const selectMaxItems = (state) =>
  state.giftBox.selectedBox ? state.giftBox.selectedBox.maxItems : 0;

export default giftBoxSlice.reducer;
