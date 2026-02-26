

import {Form, redirect} from "react-router-dom"
import {FormInput} from "./index"
import { customFetch, formatPrice } from "../utili/index"
import { toast } from "react-toastify"
import { clearCart } from "../Features/Cart/CartSlice"

export const action= (store)=> async ({request})=>{
    const formData= await request.formData()
    const {name, address}= Object.fromEntries(formData)
    const {cartItems,numItemsInCart, orderTotal, cartTotal }= store.getState().cart
    console.log(store.getState().user)
    const {id, username, email, token}=store.getState().user.user

    const info={
        name, address, 
        chargeTotal:orderTotal, 
        orderTotal:formatPrice(orderTotal), 
        cartItems, 
        numItemsInCart
    }
    console.log(info)
    try{
        let response= await customFetch.post("/orders", {data:info}, {headers:{Authorization: `Bearer ${token}`}})
        console.log(response)
        store.dispatch(clearCart())
        toast.success("order placed successfully")
        return redirect("/orders")
    }
    catch(error){
        console.log(error)
        if(error.status === 400){
            const errorMessage= error.response.data.error.message || "There was an error please check once"
            toast.error(errorMessage)
        }
        else if(error.status === 401 || 403 ){
            const errorMessage= error.response.data.error.message || "There was an error please check once"
            toast.error(errorMessage)
            return redirect("/login")
        }
        
    }

}
const CheckoutForm=()=>{
    return (
        <Form method="POST">
            <FormInput type="text" label="Username" name="name" size="input input-md w-60" placeholder="Enter UserName"/>
            <FormInput type="text" label="Address" name="address" size="input input-md w-60" placeholder="Enter Address"/>
            <button type="submit" className="capitalize btn btn-primary mt-4">place your order</button>
        </Form>
    )
}
export default CheckoutForm