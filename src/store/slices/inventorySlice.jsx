import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {
    flowers: 0,
    fruits: 0,
    water: 0,
    gingellyOil: 0,
    sesameSeeds: 0,
    incense: 0,
    lampOil: 0,
  },
};

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    setInventory(state, action) {
      state.items = { ...state.items, ...action.payload };
    },
    addItem(state, action) {
      const { item, qty } = action.payload;
      if (state.items[item] !== undefined) {
        state.items[item] += qty;
      }
    },
    consumeItem(state, action) {
      const { item, qty } = action.payload;
      if (state.items[item] !== undefined) {
        state.items[item] = Math.max(0, state.items[item] - qty);
      }
    },
    resetInventory(state) {
      state.items = { ...initialState.items };
    },
  },
});

export const { setInventory, addItem, consumeItem, resetInventory } = inventorySlice.actions;

export default inventorySlice.reducer;