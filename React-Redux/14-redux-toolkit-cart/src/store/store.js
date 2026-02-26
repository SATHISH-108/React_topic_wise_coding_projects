import { configureStore } from "@reduxjs/toolkit";
import "../Features/CartSlice/CartSlice";
import "../Features/ModalSlice/ModalSlice";
import cartReducer from "../Features/CartSlice/CartSlice";
import modalSlice from "../Features/ModalSlice/ModalSlice";
const store = configureStore({
  reducer: {
    cart: cartReducer,
    modal: modalSlice,
  },
});
export default store;
