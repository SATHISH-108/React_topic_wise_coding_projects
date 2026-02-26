import { CheckoutForm, CartTotals , SectionTitle} from "../components/index"
import { useSelector } from "react-redux"
import { redirect } from "react-router-dom";
import { toast } from "react-toastify";
export const loader=(store)=> async(argument)=>{
    const {request, context}= argument;
    // const {user}= store.getState().user
    //or
    const user= store.getState().user.user
    console.log(user)
    // const {id, username, email, token}= store.getState().user.user
if(!user){
    toast.warn("must logged in to checkout")
    return redirect("/login")
}
}
const Checkout=()=>{
    const {numItemsInCart}=useSelector((state)=>state.cart)
    if(numItemsInCart === 0){
        return <SectionTitle text="You cart is empty"/>
    }
    return (
        <>
        <SectionTitle text="place your order"/>
        <div className="grid lg:grid-cols-2 mt-8 items-center lg:ml-72 ml-24">
            <CheckoutForm/>
            <div className="hidden lg:block">
            <CartTotals/>
            </div>
        </div>
        </>
    )
}
export default  Checkout