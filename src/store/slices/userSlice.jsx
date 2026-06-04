import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  id: null,
  name: 'Devotee',
  gender: 'other',
  age: 28,
  hometown: '',
  preferredDeities: [],
  purpose: [],
  karmaTotal: 0,
  avatarUrl: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action) {
      return { ...state, ...action.payload };
    },
    updateUser(state, action) {
      return { ...state, ...action.payload };
    },
    setPreferredDeities(state, action) {
      state.preferredDeities = action.payload;
    },
    addPreferredDeity(state, action) {
      if (!state.preferredDeities.includes(action.payload)) {
        state.preferredDeities.push(action.payload);
      }
    },
    removePreferredDeity(state, action) {
      state.preferredDeities = state.preferredDeities.filter(d => d !== action.payload);
    },
    incrementKarma(state, action) {
      state.karmaTotal += action.payload;
    },
    decrementKarma(state, action) {
      state.karmaTotal -= action.payload;
    },
  },
});

export const {
  setUser,
  updateUser,
  setPreferredDeities,
  addPreferredDeity,
  removePreferredDeity,
  incrementKarma,
  decrementKarma,
} = userSlice.actions;

export default userSlice.reducer;