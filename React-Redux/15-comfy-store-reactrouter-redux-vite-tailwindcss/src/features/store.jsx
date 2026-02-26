// you can write Store (Starting with Capital)  or store (starting with small)
import { configureStore } from "@reduxjs/toolkit";
// import "./cart/cartSlice"; //if you write like this in the console it will ask name is reqired then you maintained a name in the cartSlice

import cartReducer from "./cart/cartSlice";
import userReducer from "./user/userSlice";
const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
  },
});

export default store;
