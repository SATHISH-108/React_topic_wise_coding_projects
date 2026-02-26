import { useSelector, useDispatch } from "react-redux";
import { generateAmountOptions, formatPrice } from "../Utilies";
import {removeItem, editItem} from "../Features/CartSlice"
import { CartTotals, SectionTitle } from "../components/index";

const Cart=()=>{
    const {cartItems, numItemsInCart}=useSelector((state)=>state.cart)
    const dispatch= useDispatch()
    if(numItemsInCart=== 0){
        return <SectionTitle text="Your cart is empty.."/>
    }
    return (
        <div className="mr-24 ml-24">
            <SectionTitle text="Shopping cart"/>
            <div className="grid lg:grid-cols-2 gap-x-8 mt-8">
                <div>
            {cartItems.map((item)=>{
                const {cartID, productID, title, price, amount, image, description, colors, category , company,activeColor }= item;
                return (
                    <div key={cartID} className="flex items-center justify-around mb-3 bg-base-200 rounded-box p-2">
                        <img src={image} alt={title} className="w-24 h-24 rounded-box"/>
                        <div>
                            <h1>{title}</h1>
                            <h1>{company}</h1>
                            <p>Color : <button style={{backgroundColor: activeColor}} className="btn btn-xs btn-circle"></button></p>
                            </div>
                            <div className="flex flex-col items-center">
                                <h1>Amount</h1>
                                 <div>
                                <select id="amount" value={amount} name="amount"
                                onChange={(e)=>dispatch(editItem({cartID, amount:parseInt(e.target.value)}))} 
                                    >
                                    {generateAmountOptions(amount+5)}
                                </select>
                                <button className="link link-primary link-hover" onClick={()=>dispatch(removeItem(cartID))}>remove</button>
                                </div> 
                        </div>
                        <h1>{formatPrice(price)}</h1>
                        </div>
                )
            })}
            </div>
            <CartTotals/>
        </div>
        </div>
    )
}
export default Cart;