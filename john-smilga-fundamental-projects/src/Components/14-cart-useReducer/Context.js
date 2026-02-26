import React, { useContext, useReducer, useEffect } from "react";
import cartItems from "./data";
import reducer from "./reducer";
import GetTotal from "./GetTotal";
export let appContext = React.createContext();
export let useGlobalContext = () => {
  return useContext(appContext);
};
const initialState = {
  loading: false,
  // cart: [...cartItems],
  cart: [],
  total: 0,
  amount: 0,

  // cart: new Map(cartItems.map((item) => [item.id, item])),
};
const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { totalAmount, totalCost } = GetTotal(state.cart);
  // console.log(state);
  let url = "https://course-api.com/react-useReducer-cart-project";
  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
    // console.log("clear");
  };
  const removeItem = (id) => {
    // console.log(id);
    dispatch({ type: "REMOVE", payload: id });
  };
  const increase = (id) => {
    // console.log("increase");
    dispatch({ type: "INCREASE", payload: id });
  };
  const decrease = (id) => {
    // console.log("decrease");
    dispatch({ type: "DECREASE", payload: id });
  };
  const getData = async (url) => {
    try {
      dispatch({ type: "LOADING" });
      let response = await fetch(url);
      let cartData = await response.json();
      // console.log(cartData);
      dispatch({ type: "DISPLAY_ITEMS", payload: cartData });
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getData(url);
  }, []);
  return (
    <appContext.Provider
      value={{
        ...state,
        clearCart,
        removeItem,
        increase,
        decrease,
        totalAmount,
        totalCost,
      }}
    >
      {children}
    </appContext.Provider>
  );
};
export default AppProvider;
