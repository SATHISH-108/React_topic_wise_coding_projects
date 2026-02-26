const reducer = (state, action) => {
  if (action.type === "CLEAR_CART") {
    // console.log("CLEAR");
    return { ...state, cart: [] };
  }
  if (action.type === "REMOVE") {
    // console.log("REMOVE");
    return {
      ...state,
      cart: state.cart.filter((cartItem) => cartItem.id !== action.payload),
    };
  }

  if (action.type === "INCREASE") {
    // console.log("Increase");
    let tempCart = state.cart.map((cartItem) => {
      if (cartItem.id === action.payload) {
        return { ...cartItem, amount: cartItem.amount + 1 };
      }
      return cartItem;
    });
    return { ...state, cart: tempCart };
  }
  if (action.type === "DECREASE") {
    // console.log("Decrease");
    let tempCart = state.cart.map((cartItem) => {
      if (cartItem.id === action.payload && cartItem.amount > 1) {
        return { ...cartItem, amount: cartItem.amount - 1 };
      }
      return cartItem;
    });
    return { ...state, cart: tempCart };
  }
  if (action.type === "LOADING") {
    return { ...state, loading: true };
  }
  if (action.type === "DISPLAY_ITEMS") {
    return { ...state, cart: action.payload, loading: false };
  }
  if (action.type === "GET_TOTALS") {
    state.cart.reduce((cartTotal, cartItem) => {
      const { price, amount } = cartItem;
      let itemTotal = price * amount;
      console.log(itemTotal + itemTotal);
      console.log(amount + amount);
      // cartTotal.total += itemTotal;
      // cartTotal.amount += amount;
      // console.log(cartTotal);
    });
    // console.log(result);
  }
  return state;
};
export default reducer;
