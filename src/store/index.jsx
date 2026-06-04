import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import karmaReducer from './slices/karmaSlice';
import inventoryReducer from './slices/inventorySlice';
import pilgrimageReducer from './slices/pilgrimageSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    karma: karmaReducer,
    inventory: inventoryReducer,
    pilgrimage: pilgrimageReducer,
  },
});

export const RootState = store.getState;
export const AppDispatch = store.dispatch;