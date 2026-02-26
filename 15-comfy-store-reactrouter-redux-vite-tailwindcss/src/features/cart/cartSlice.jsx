import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
const defaultState = {
  cartItems: [],
  numItemsInCart: 0,
  cartTotal: 0,
  shipping: 500,
  tax: 0,
  orderTotal: 0,
};
//JSON.parse()=> Converts JSON strings to Javascript Objects.
//JSON.stringify()=> Conversts Javascript Objects to JSON strings.

const getCartFromLocalStorage = () => {
  return JSON.parse(localStorage.getItem("cart")) || defaultState;
};
const cartSlice = createSlice({
  name: "cart",
  // initialState: defaultState,
  initialState: getCartFromLocalStorage(),
  reducers: {
    addItem: (state, action) => {
      const { product } = action.payload;
      console.log(product);
      // console.log(state.cartItems);
      const item = state.cartItems.find(
        (item) => item.cartID === product.cartID
      );
      if (item) {
        console.log("IF");
        item.amount += product.amount;
      } else {
        console.log("ELSE");
        state.cartItems.push(product);
      
      }
      state.numItemsInCart += product.amount;
      state.cartTotal += product.price * product.amount;
      cartSlice.caseReducers.calculateTotals(state);
      //or
      // state.tax = 0.1 * state.cartTotal;
      // state.orderTotal = state.cartTotal + state.shipping + state.tax;
      // localStorage.setItem("cart", JSON.stringify(state));
      toast.success("Item added to cart");
    },
    clearCart: (state) => {
      localStorage.setItem("cart", JSON.stringify(defaultState));
      return defaultState;
    },
    removeItem: (state, action) => {
      // console.log(action.payload);
      const item = state.cartItems.find(
        (item) => item.cartID === action.payload
      );
      state.cartItems = state.cartItems.filter(
        (item) => item.cartID !== action.payload
      );
      console.log(state.cartItems.length);
      state.numItemsInCart -= item.amount;
      state.cartTotal -= item.price * item.amount;
      cartSlice.caseReducers.calculateTotals(state);
      toast.error("Item removed from the cart");
    },
    editItem: (state, action) => {
      console.log(action.payload);
      const { cartID, amount } = action.payload;
      const item = state.cartItems.find((item) => item.cartID === cartID);
      // console.log(item);
      // state.numItemsInCart += amount;
      state.numItemsInCart += amount - item.amount;
      // item.amount 1  amount 6 (i am adding in edit bar in cartItem)=>state.numItemsInCart+= amount-item.amount=> state.numItemsInCart+=6-1( 5 will be added in numItemsInCart in cart icon 25+5 =30)
      //item.amount 10 amount 15 => state.numItemsInCart+=amount-item.amount => state.numItemsInCart += 15-10(5 will be added in numItemsInCart in cart icon 25+5 =30)
      state.cartTotal += item.price * (amount - item.amount);
      item.amount = amount;
      cartSlice.caseReducers.calculateTotals(state);
      toast.success("Cart is Updated");
    },
    calculateTotals: (state) => {
      state.tax = 0.1 * state.cartTotal;
      state.orderTotal = state.cartTotal + state.shipping + state.tax;
      localStorage.setItem("cart", JSON.stringify(state));
    },
  },
});

// 1// export default cart;
//2
export default cartSlice.reducer;
// console.log(cartSlice);
export const { addItem, clearCart, removeItem, editItem } = cartSlice.actions;
