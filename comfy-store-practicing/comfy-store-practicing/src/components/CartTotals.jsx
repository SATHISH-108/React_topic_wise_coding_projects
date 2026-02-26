import { useSelector } from "react-redux"
import { formatPrice } from "../Utilies"
import { Link } from "react-router-dom"
const CartTotals=()=>{
    const {shipping, tax, orderTotal, cartTotal}= useSelector((state)=>state.cart);
    return (
        <div>
            <div className="card bg-base-300 p-2 pb-4 mb-2">
            <h1 className="text-xl">SubTotal {formatPrice(cartTotal)}</h1>
            <h1 className="text-xl">Shipping {formatPrice(shipping)}</h1>
            <h1 className="text-xl">Tax {formatPrice(tax)}</h1>
            <h1 className="text-xl">OrderTotal {formatPrice(orderTotal)}</h1>
            </div>
            <Link to="/checkout" className="btn btn-primary">Proceed to checkout</Link>
        </div>
    )
}
export default CartTotals