import { formatPrice } from "../Utilies/index";
import { useState } from "react";
import { Link } from "react-router-dom";
export const loader = async (argument) => {
    const { context, params, request } = argument;
    const { productId } = params
    let response = await customFetch(`/products/${productId}`)
    // console.log(response)
    return { data: response.data.data }
}
import { useLoaderData, useParams } from "react-router-dom"
import { customFetch, generateAmountOptions } from "../Utilies/index";
import { useDispatch } from "react-redux"
import { addItem } from "../Features/CartSlice";
const SingleProduct = () => {
    // const {productId}=useParams()
    const { data } = useLoaderData()
    const { id } = data;
    const { image, title, price, colors, company, description, category } = data.attributes;
    const [amount, setAmount] = useState(1);
    const [activeColor, setActiveColor] = useState(colors[0])
    const dispatch = useDispatch()
    const info = {
        cartID: id + activeColor,
        productID: id,
        amount,
        activeColor,
        image, title, price, colors, company, description, category

    }
    return (
        <>
            <div className="flex items-center justify-around w-52 mt-5">
                <Link to="/">Home </Link>
                <Link to="/products">Products</Link>
            </div>

            <div key={id} className="grid lg:grid-cols-2 items-center mt-12">
                <img src={image} alt={title} className="w-60 h-60" />
                <div>
                    <h1>{title}</h1>
                    <h1>{company}</h1>
                    <h1>{category}</h1>
                    <h1>{formatPrice(price)}</h1>
                    <p>{description}</p>
                    <div>         {/* Colors */}
                        <h1>Colors</h1>
                        {colors.map((color) => {
                            return <button style={{ backgroundColor: color }} key={color} className={`btn btn-circle btn-xs ${color === activeColor && "border-1 border-red-600"}`} onClick={() => setActiveColor(color)}></button>
                        }
                        )}
                    </div>
                    <div>{/* Amount*/}
                        <h1>Amount</h1>
                        <select className="select select-sm w-60 border-bg-300 bg-base-300" id={amount}
                             onChange={(e) => setAmount(parseInt(e.target.value))}
                            value={amount}>
                            {generateAmountOptions(20)}
                        </select>
                    </div>
                    <button onClick={() => dispatch(addItem({ productInfo: info }))} className="btn btn-primary capitalize">add to bag</button>
                </div>
            </div>
        </>

    )
}
export default SingleProduct