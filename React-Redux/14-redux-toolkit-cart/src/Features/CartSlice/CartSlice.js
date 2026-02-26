//name is a required option for createSlice
//https://www.course-api.com/react-useReducer-cart-project

import CartItemsData from "../../components/CartItemsData/CartItemsData";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
let url = "https://www.course-api.com/react-useReducer-cart-project";

const initialState = {
  isLoading: false,
  cartItems: [],
  // cartItems: CartItemsData,
  total: 0,
  amount: 0,
};

//syntax:-
//createAsyncThunk(action, callback function)

// export const getCartItems = createAsyncThunk("getCartItems", () => {
//   return (
//     fetch(url)
//       .then((resp) => resp.json())
// .then((data)=>{
//   return data
// })
//       .catch((error) => console.log(error))
//   );
// });

//or
//syntax:-
//createAsyncThunk(action, callback function)

// createAsyncThunk("getCartItems, () => {
//   return fetch(url).then((resp) => resp.json());
// }

//or

export const getCartItems = createAsyncThunk(
  "getCartItems",
  async (name, thunkAPI) => {
    //You can write "cart/getCartItems" , or "getCartItems", or  "" any thing is fine it will work.
    try {
      // console.log(name);
      // console.log(thunkAPI);
      // console.log(thunkAPI.getState);
      // console.log(thunkAPI.getState());
      // thunkAPI.dispatch(openModal());
      let response = await axios(url);
      let data = await response.data;
      return data;
      // console.log(data);
    } catch (error) {
      thunkAPI.rejectWithValue("something went wrong..");
      console.log(error);
    }
  }
);
const cart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    removeItem: (state, action) => {
      const filteredItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );
      return { ...state, cartItems: filteredItems };
      //OR
      //   state.cartItems = filteredItems;
    },
    incrementItem: (state, action) => {
      const increasedItem = state.cartItems.find(
        (item) => item.id === action.payload
      );
      increasedItem.amount += 1;
      //OR
      //   increasedItem.amount = increasedItem.amount + 1;
    },
    decrementItem: (state, action) => {
      //   console.log(action);
      const itemId = action.payload;
      const decreasedItem = state.cartItems.find((item) => item.id === itemId);
      if (decreasedItem.amount > 1) {
        // decreasedItem.amount -= 1;
        //OR
        decreasedItem.amount = decreasedItem.amount - 1;
      }
    },
    calculateTotal: (state) => {
      let amount = 0;
      let total = 0;
      state.cartItems.forEach((item) => {
        amount = amount + item.amount;
        total = total + item.amount * item.price;
        // console.log(amount);
        // console.log(total);
      });
      return { ...state, amount: amount, total: total };
    },
    clearCart: (state) => {
      return { ...state, cartItems: [] };
      // state.cartItems=[]
    },
  },

  //you can write the extra reducers out side of the reducers
  //and [getCartItems.pending] : (state)=>{} is not working the reason that this method is old version
  //(Object Notation Method)=>Old Version Method

  // extraReducers: {
  //   [getCartItems.pending]: (state) => {
  //     // state.isLoading = true;
  //   },
  //   [getCartItems.fulfilled]: (state, action) => {
  //     // console.log("call");
  //     // console.log(action.payload);
  //     // state.isLoading = false;
  //     state.cartItems = action.payload;
  //     console.log(state.cartItems);
  //   },
  //   [getCartItems.rejected]: (state) => {
  //     // state.isLoading = false;
  //   },
  // },

  //latest version you can try with builder callback method
  //builder callback Notation.

  extraReducers: (builder) => {
    builder
      .addCase(getCartItems.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCartItems.fulfilled, (state, action) => {
        // console.log(action);
        // const {payload}= action
        state.isLoading = false;
        state.cartItems = action.payload;
      })
      .addCase(getCartItems.rejected, (state, action) => {
        state.isLoading = false;
        console.log(action);
      });
  },
});
// console.log(cart);
export const {
  removeItem,
  incrementItem,
  decrementItem,
  calculateTotal,
  clearCart,
} = cart.actions;
export default cart.reducer;
// export default cart;
