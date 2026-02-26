import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify"
const defaultState = {
    cartItems: [],
    numItemsInCart: 0,
    cartTotal: 0,
    shipping: 500,
    tax: 0,
    orderTotal: 0
}
const getCartFromLocalStorage=()=>{
    return JSON.parse(localStorage.getItem("cart")) || defaultState

}
const cartSlice = createSlice({
    name: "cart",
    // initialState: defaultState,
    initialState:getCartFromLocalStorage(), 
    reducers: {
        addItem: (state, action) => {
            const { product } = action.payload
            // console.log(action.payload)
            const item = state.cartItems.find((item) => item.cartID === product.cartID)
            if (item) {
                console.log("IF")
                item.amount += product.amount
            }
            else {
                state.cartItems.push(product)
                // console.log(product.price)
            }
            state.numItemsInCart += product.amount
            state.cartTotal += product.price * product.amount
            cartSlice.caseReducers.calculateTotal(state)
            toast.success("Item added to the cart")
        },
        removeItem: (state, action) => {
            const item = state.cartItems.find((item) => item.cartID === action.payload)
            state.cartItems = state.cartItems.filter((item) => item.cartID !== action.payload)
            state.numItemsInCart -= item.amount
            state.cartTotal -= item.price * item.amount
            cartSlice.caseReducers.calculateTotal(state)
            toast.error("Item removed from the cart")
        },
        editItem: (state, action) => {
            const {cartID,amount}= action.payload
            const item= state.cartItems.find((item)=>item.cartID === cartID)
            state.numItemsInCart+=amount-item.amount
            state.cartTotal+=item.price * (amount-item.amount)
            item.amount=amount
            cartSlice.caseReducers.calculateTotal(state)
            toast.success("Cart is updated")
        },
        clearCart: (state, action) => {
            localStorage.setItem("cart", JSON.stringify(defaultState))
            return defaultState
            
        },
        calculateTotal: (state) => {
            state.tax = 0.1 * state.cartTotal
            state.orderTotal = state.tax + state.shipping + state.cartTotal
            localStorage.setItem("cart", JSON.stringify(state))
            // console.log(state.tax)
            // console.log(state.orderTotal)
        },

    }
})
// console.log(cart)
export default cartSlice.reducer
export const { addItem, removeItem, editItem, clearCart } = cartSlice.actions

