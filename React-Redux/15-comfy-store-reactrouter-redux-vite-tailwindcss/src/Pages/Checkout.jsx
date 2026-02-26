import React from "react";
import { useSelector } from "react-redux";
import { redirect} from "react-router-dom";
import {toast} from "react-toastify"
import { SectionTitle , CheckoutForm, CartTotals} from "../components/index";
export const loader=(store)=> ()=>{
  // console.log(store.getState())
   // const {user}= store.getState().user
    //or
  const user= store.getState().user.user
  // console.log(user) {id:4, username:"demo user", email:test@test.com",
  // token:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwiaWF0IjoxNzM1NTU1Njg1LCJleHAiOjE3MzgxNDc2ODV9.cz9Vl0yZeZq3GbZ1dLnS4cxsTAyyVkAoJBoIXSKQsZ8",
  //  provider:"local" }
  if(!user){
    toast.warn("You must be logged in to checkout")
    return redirect("/login")
  }
  return null;
}
const Checkout = () => {
  const {cartTotal}= useSelector((state)=>state.cart)
  
  if(cartTotal === 0 ){
    return <SectionTitle text="Your cart is empty" />
  }
  return(
    <div>
      <SectionTitle text="place your order"/>
      <div className="mt-8 grid gap-8 md:grid-cols-2 items-start ">
      <CheckoutForm/>
      <CartTotals/>
      </div>
      
    </div>
  ) 
};

export default Checkout;
