
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./Cart/CartSlice"
import userReducer from "./User/UserSlice"
const store= configureStore({
    reducer:{
        cart:cartReducer,
        user:userReducer,
    }
    
})
// console.log(store)
export default store