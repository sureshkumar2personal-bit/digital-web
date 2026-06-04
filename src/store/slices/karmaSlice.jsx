import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  total: 0,
  level: 'Seeker',
  history: [],
};

const karmaSlice = createSlice({
  name: 'karma',
  initialState,
  reducers: {
    setKarma(state, action) {
      state.total = action.payload;
    },
    addKarma(state, action) {
      state.total += action.payload.points;
      state.history.push({
        action: action.payload.action,
        points: action.payload.points,
        timestamp: action.payload.timestamp || new Date().toISOString(),
      });
    },
    setLevel(state, action) {
      state.level = action.payload;
    },
  },
});

export const { setKarma, addKarma, setLevel } = karmaSlice.actions;

export default karmaSlice.reducer;