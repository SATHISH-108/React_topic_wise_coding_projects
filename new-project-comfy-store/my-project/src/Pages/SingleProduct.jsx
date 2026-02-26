import { useSelector, useDispatch } from "react-redux";
import { useLoaderData , Link} from "react-router-dom"
import { customFetch, generateAmountOptions } from "../utili/index";
import { formatPrice } from "../utili/index";
import { useState } from "react";
import {addItem} from "../Features/Cart/CartSlice"

export const loader = async (argument) => {
    const { params, context, request } = argument;
    const productId = params.productId
    let response = await customFetch(`/products/${productId}`)
    // console.log(response)
    return response.data.data

}

const SingleProduct = () => {
    const { id, attributes } = useLoaderData()
    const { colors, company, description, createdAt, image, price, publishedAt, title } = attributes;

    const [productColor, setProductColor] = useState(colors[0])
    const [amount, setAmount] = useState(1)
    const { cartItems, numItemsInCart, orderTotal, cartTotal } = useSelector((state) => state.cart)
    const dispatch= useDispatch()
    const info = {
        productID: id,
        cartID: id + productColor,
        cartItems,
        numItemsInCart,
        orderTotal,
        cartTotal,
        amount:amount,
        image, productColor,company, description, createdAt, price, publishedAt, title 
    }
    // const handleAmount = (e) => {
    //     setAmount(parseInt(e.target.value))
    // }
    return (
        <div className=" mr-20 ml-20 mt-4">
            <div className="flex items-center justify-around w-48">
                <Link to="/">Home</Link> 
                {/* <p>></p> */}
                <Link to="/products">Products</Link>
            </div>
            <div className="grid lg:grid-cols-2 items-center">
                <img src={image} alt={title} className="h-72 w-72 rounded-box" />
            <div>
                <h1>Title : {title}</h1>
                <h1>Price : {formatPrice(price)}</h1>
                <h1>Company : {company}</h1>
                <p>{description}</p>
                {/* Color */}
                <div className="mt-6">
                    <h4 className="font-medium capitalize text-md tracking-wider">
                        Colors
                    </h4>
                    <div>
                        {colors.map((color) => {
                            return (
                                <button
                                    key={color}
                                    type="button"
                                    className={`badge w-6 h-6 mr-2 ${color === productColor && "border-1 border-primary"
                                        }`}
                                    style={{ backgroundColor: color }}
                                    onClick={() => setProductColor(color)}
                                ></button>
                            );
                        })}

                    </div>
                </div>
                {/* AMOUNT */}
                <div className="form-control w-full max-w-xs">
                    <label className="label" htmlFor="amount">
                        <h4 className="font-medium tracking-wider capitalize text-md">
                            amount
                        </h4>
                    </label>
                    <select
                        className="select select-secondary select-bordered select-md"
                        id="amount"
                        value={amount}
                        // onChange={handleAmount}
                    //OR
                    onChange={(e)=>setAmount(parseInt(e.target.value))}
                    >
                        {generateAmountOptions(20)}
                    </select>
                </div>
            
            <div className="mt-12">
                <button onClick={()=>dispatch(addItem({product:info}))}
                    className="btn btn-primary capitalize">Add to bag</button>
            </div>
            </div>
            </div>
        </div>
    )
}
export default SingleProduct