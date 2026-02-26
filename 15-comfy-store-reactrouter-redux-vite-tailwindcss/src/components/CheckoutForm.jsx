import {Form, redirect} from "react-router-dom"
import {FormInput , SubmitBtn }from "./index";
import { customFetch, formatPrice } from "../utils/index";
import { clearCart } from "../features/cart/cartSlice";
import { toast } from "react-toastify";

// export const action =(store)=>async ({request})=>{
    //or 
    export const action =(store)=>async (argument)=>{
    const {request}=argument
    // console.log(store.getState())
    const formData= await  request.formData()
    // console.log(formData) //FormData {}
    const {name, address}= Object.fromEntries(formData)
    const {cartItems, cartTotal, numItemsInCart, orderTotal, shipping, tax}= store.getState().cart
    const {id, username, email, token}= store.getState().user.user
    // const {id:4, username:"demo user", email:"test@test.com", tokens}= store.getState().user.user-
    const info={
        name, address, 
        chargeTotal:orderTotal, 
        orderTotal:formatPrice(orderTotal), 
        cartItems, 
        numItemsInCart
    }
   try{
    let response = await customFetch.post("/orders", {data:info}, 
        {headers:{
            Authorization: `Bearer ${token}`
        }}
    )
    // console.log(response) 
    //data:{address : "Smile Street, Quipville",
    // cartItems: [{ amount:1, cartID:"6#FF5733", company:"Modenza", image: "https://images.pexels.com/photos/3679601/pexels-photo-3679601.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", 
// price: "17999",productColor:"#FF5733", productID :6, title:"coffee table"..}],
    // createdAt :"2025-01-06T17:14:43.230Z", 
    // id :12471
    // name:"Funnybones Fred", 
    // numItemsInCart:1,
    // orderTotal:"$202.99"
    // publishedAt: "2025-01-06T17:14:43.226Z"
    // updatedAt :"2025-01-06T17:14:43.230Z"
    // }

    store.dispatch(clearCart())
    toast.success("order placed successfully")
    return redirect("/orders")
   }
   catch(error){
    console.log(error)
    // if you write `Bearer $ {token}` if you click on place your order button with empty inputs it gives status:400 , message: "Please provide name value", name:"BadRequestError" .
        // if you write `Bearer $ {tokens}` it give status:401 , message: "Missing or invalid credentials", name: "UnauthorizedError" .
    if(error.response.status === 400 ){
        const errorMessage= error.response.data.error.message || "there was an error placing your order"
        toast.error(errorMessage)
    }
    else if (error.response.status === 401 || 403){
        const errorMessage= error.response.data.error.message || "there was an error placing your order"
        toast.error(errorMessage)
        return redirect("/login")
    }
    return null;
   }
}
const CheckoutForm=()=>{
    return (
        <Form method="POST" className="flex flex-col gap-y-4">
            <h1 className="font-medium text-xl capitalize">shipping information</h1>
            <FormInput label="first name" name="name" type="text"/>
            <FormInput label="address" name="address" type="text"/>
            <div className="mt-4">
                <SubmitBtn text="place your order"/>
            </div>
      </Form>
    )
}
export default CheckoutForm;