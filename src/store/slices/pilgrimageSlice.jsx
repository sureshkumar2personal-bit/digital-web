import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentDestination: null,
  kmCompleted: 0,
  kmTotal: 0,
  status: 'not_started',
};

const pilgrimageSlice = createSlice({
  name: 'pilgrimage',
  initialState,
  reducers: {
    setPilgrimage(state, action) {
      return { ...state, ...action.payload };
    },
    setDestination(state, action) {
      state.currentDestination = action.payload;
    },
    updateProgress(state, action) {
      state.kmCompleted = action.payload.kmCompleted;
      state.kmTotal = action.payload.kmTotal;
      state.status = action.payload.status;
    },
    resetPilgrimage(state) {
      return initialState;
    },
  },
});

export const { setPilgrimage, setDestination, updateProgress, resetPilgrimage } = pilgrimageSlice.actions;

export default pilgrimageSlice.reducer;