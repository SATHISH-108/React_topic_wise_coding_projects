import { createSlice } from "@reduxjs/toolkit"
import { toast } from "react-toastify"
const defaultState = {
    cartItems: [],
    numItemsInCart: 0,
    orderTotal: 0,
    cartTotal: 0,
    tax: 0,
    shipping: 500
}
const getCartFromLocalStorage=()=>{
    return JSON.parse(localStorage.getItem("cart"))
}
const cartSlice = createSlice({
    name: "cart",
    initialState : getCartFromLocalStorage() ||  defaultState,
    reducers: {
        addItem: (state, action) => {
            const { productInfo } = action.payload
            const item = state.cartItems.find((item) => item.cartID === productInfo.cartID)
            if (item) {
                item.amount += productInfo.amount
            }
            else{
                state.cartItems.push(productInfo)
            }
            state.numItemsInCart += productInfo.amount
            state.cartTotal += productInfo.price * productInfo.amount
            cartSlice.caseReducers.calculateTotal(state);
            toast.success("Item added to the cart")
        },
        removeItem: (state, action) => {
            const item = state.cartItems.find((item) => item.cartID === action.payload)
            state.cartItems = state.cartItems.filter((item) => item.cartID !== action.payload)
            state.numItemsInCart -= item.amount
            state.cartTotal-= item.price* item.amount
            cartSlice.caseReducers.calculateTotal(state);
            toast.error("Item removed from the cart");
        },
        editItem: (state, action) => { 
            // console.log(action.payload)
            const {cartID, amount}= action.payload
            const item= state.cartItems.find((item)=>item.cartID === cartID)
            // console.log(amount)
            state.numItemsInCart+= amount-item.amount
            state.cartTotal+=item.price*(amount-item.amount)
            item.amount=amount
            cartSlice.caseReducers.calculateTotal(state)
            toast.success("Item is Updated")
        },
        clearCart:(state)=>{
            localStorage.setItem("cart", JSON.stringify(defaultState))
            return defaultState
        }, 
        calculateTotal: (state) => {
            state.tax = 0.1 * state.cartTotal;
            state.orderTotal = state.cartTotal + state.shipping + state.tax;
            localStorage.setItem("cart", JSON.stringify(state));
          },
    }

})

export default cartSlice.reducer
export const { addItem, removeItem, editItem, clearCart } = cartSlice.actions