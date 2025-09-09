import { configureStore } from "@reduxjs/toolkit";
import { productReducer } from "../features/products/productSlice";
import { useSelector, type TypedUseSelectorHook } from "react-redux";
import { brandReducer } from "../features/brands/brandSlice";
import { cartReducer } from "../features/cart/cartSlice";

export const store = configureStore({
  reducer: {
    productReducer,
    brandReducer,
    cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDisPatch = typeof store.dispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;