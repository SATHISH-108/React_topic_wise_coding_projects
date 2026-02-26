import { useSelector } from "react-redux"
import { formatPrice } from "../utili"

const CartTotals=()=>{
    const {shipping, tax , orderTotal , cartTotal}=useSelector((state)=>state.cart)

    return (
        <div className="card bg-base-300 w-80 h-60 p-2 flex flex-col justify-around">
        <p className="flex items-center justify-around">Subtotal <span>{formatPrice(cartTotal)}</span></p>
        <p className="flex items-center justify-around">Shipping <span>{formatPrice(shipping)}</span></p>
        <p className="flex items-center justify-around">Tax <span>{formatPrice(tax)}</span></p>
        <p className="flex items-center justify-around">OrderTotal <span>{formatPrice(orderTotal)}</span></p>
        </div>
    )

}
export default CartTotals