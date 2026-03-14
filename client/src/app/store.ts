import { configureStore } from "@reduxjs/toolkit";
import { formsApi } from "../services/api/graphqlApi";

export const store = configureStore({
  reducer: {
    [formsApi.reducerPath]: formsApi.reducer,
  },

  middleware: (getDefaultMiddleWare) =>
    getDefaultMiddleWare().concat(formsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
