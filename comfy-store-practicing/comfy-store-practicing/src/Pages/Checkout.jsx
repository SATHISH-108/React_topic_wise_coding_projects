import { useSelector } from "react-redux"
import { CheckoutForm, CartTotals, SectionTitle } from "../components/index"
import { redirect } from "react-router-dom";
export const loader=(store)=>async ({request})=>{
    const {user}= store.getState().user;
    // console.log(user)
    if(!user){
        return redirect("/login")
    }
}
const Checkout = () => {
    const { numItemsInCart } = useSelector((state) => state.cart)
    if (numItemsInCart === 0) {
        return <SectionTitle text="cart is empty" />
    }
    return (
        <div>
            <SectionTitle text="Place your orders" />
            <div className="grid lg:grid-cols-2 ml-20 mr-20 mt-8">
                <CheckoutForm />
                <CartTotals />
            </div>
        </div>
    )
}

export default Checkout