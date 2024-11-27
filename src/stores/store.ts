import { PayloadAction, combineReducers, configureStore, createSlice } from "@reduxjs/toolkit";

import { emptySplitApi } from "@/services/api/emptySplitApi.service";

const authSlice = createSlice({
  name: "auth",
  initialState: { token: null as string | null },
  reducers: {
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    clearToken: state => {
      state.token = null;
    },
  },
});

export const { setToken, clearToken } = authSlice.actions;

const rootReducer = combineReducers({
  [emptySplitApi.reducerPath]: emptySplitApi.reducer,
  auth: authSlice.reducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(emptySplitApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
