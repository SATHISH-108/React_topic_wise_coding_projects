//In the Redux useDispatch() method is used for the function calling.

import { useLoaderData, Link , useParams} from "react-router-dom";
import { customFetch, formatPrice } from "../utils";
import { useState } from "react";
import { generateAmountOptions } from "../utils/index";
import { useDispatch } from "react-redux";
import { addItem } from "../features/cart/cartSlice";


// export const loader = async ({params}) => {
  //or
export const loader = async (argument) => {
  const {request, params, context}=argument
  // console.log(useParams()) (won't work in child component (hook rules))
  let response = await customFetch(`/products/${params.productId}`);
  let product = response.data.data;
  // console.log(product);
  return { product };
};
const SingleProduct = () => {
  // console.log(useParams()) // {productId:24} hook can write in the parent component not in child component (Hook rules)
  //Hooks can only be called inside of the body of a function component
  const { product } = useLoaderData();
  // console.log(product);
  const { id } = product;
  const { price, image, title, description, colors, company } =
    product.attributes;
  const dollarsAmount = formatPrice(price);
  const [productColor, setProductColor] = useState(colors[0]);
  const [amount, setAmount] = useState(1);

  const handleAmount = (e) => {
    setAmount(parseInt(e.target.value));
  };

  const cartProduct = {
    cartID: product.id + productColor,
    productID: product.id,
    image,
    title,
    price,
    company,
    productColor,
    amount,
  };
  const dispatch = useDispatch();
  // console.log(dispatch);
  const addToCart = () => {
    dispatch(addItem({ product: cartProduct }));
  };
  return (
    <section>
      <div className="text-md breadcrumbs">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/products">Products</Link>
          </li>
        </ul>
      </div>
      {/* Product Details Container*/}
      <div key={id} className="grid gap-y-8 lg:grid-cols-2 lg:gap-x-16">
        {/* IMAGE */}
        <img
          src={image}
          alt={title}
          className="object-cover w-96 h-96 rounded-lg lg:w-full "
        />
        {/* Product Content*/}
        <div>
          <h1 className="capitalize text-3xl font-bold">{title}</h1>
          <h4 className="text-xl font-bold  mt-2 text-neutral-content">
            {company}
          </h4>
          {/* <p className="mt-3 text-xl">${price / 100}</p> */}
          <p className="mt-3 text-xl">{dollarsAmount}</p>
          <p className="mt-6 leading-8">{description}</p>
          {/* COLORS */}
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
                    className={`badge w-6 h-6 mr-2 ${
                      color === productColor && "border-1 border-primary"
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
              onChange={handleAmount}
              //OR
              // onChange={(e)=>setAmount(parseInt(e.target.value))}
            >
              {generateAmountOptions(20)}
            </select>
          </div>
          <div className="mt-10">
            <button className="btn btn-secondary btn-md capitalize" onClick={addToCart}>
              add to bag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SingleProduct;
