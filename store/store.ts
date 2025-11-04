import { configureStore } from "@reduxjs/toolkit";
import filters from "./filtersSlice";
import listings from "./listingsSlice";

export const makeStore = () => configureStore({ reducer: { filters, listings } });
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];