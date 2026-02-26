// import { formatPrice, generateAmountOptions } from "../utili/index";
// import { useDispatch } from "react-redux";
// import { removeItem, editItem } from "../Features/Cart/CartSlice";
// const CartItem = ({ cartItem }) => {
//   const {
//     cartID,
//     productID,
//     image,
//     title,
//     price,
//     company,
//     productColor,
//     amount,
//   } = cartItem;
//   const dispatch = useDispatch();
//   const removeItemFromTheCart = () => {
//     dispatch(removeItem(cartID));
//   };
//   const handleAmount = (e) => {
//     dispatch(editItem({ cartID, amount: parseInt(e.target.value) }));
//   };
//   return (
//     <div
//       key={cartID}
//       className=" mb-12 flex flex-col gap-y-4 sm:flex-row flex-wrap border-b border-base-300 pb-6  last:border-b-0"
//     >
//       {/* IMAGE */}
//       <img
//         src={image}
//         alt={title}
//         className="h-24 w-24 rounded-lg sm:h-32 object-cover"
//       />
//       {/* INFO */}
//       <div className="sm:ml-16 sm:w-48">
//         {/* TITLE */}
//         <h3 className="capitalize font-medium">{title}</h3>
//         {/* COMPANY */}
//         <h4 className="capitalize text-sm text-neutral-content">{company}</h4>
//         {/* COLOR */}
//         <p className="mt-4 text-sm capitalize flex items-center gap-x-2">
//           color :
//           <span
//             className="badge badge-sm"
//             style={{ backgroundColor: productColor }}
//           ></span>
//         </p>
//       </div>
//       <div className="sm:ml-12">
//         {/* AMOUNT */}
//         <div className="form-control max-w-xs">
//           <label htmlFor="amount" className="label p-0">
//             <span className="label-text">Amount</span>
//           </label>
//           <select
//             name="amount"
//             id="amount"
//             className="mt-2 select select-base select-bordered select-xs"
//             value={amount}
//             // onChange={(e) => dispatch(cartID, parseInt(e.target.value))}
//             //or
//             onChange={handleAmount}
//           >
//             {generateAmountOptions(amount + 5)}
//           </select>
//         </div>


//         {/* REMOVE */}
//         <button
//           className="link link-primary link-hover mt-2 text-sm"
//           // onClickCapture={()=>dispatch(removeItem(cartID))}
//           //or
//           onClick={removeItemFromTheCart}
//         >
//           remove
//         </button>
//       </div>

//       {/* PRICE */}
//       <p className="font-medium sm:ml-auto">{formatPrice(price)}</p>
//     </div>
//   );
// };

// export default CartItem;



import { formatPrice, generateAmountOptions } from "../utili/index";
import { useDispatch } from "react-redux"
import { editItem, removeItem } from "../Features/Cart/CartSlice";
const CartItem=({cartItem})=>{
    // console.log({cartItem})
    const {image, title, amount, productColor, price, cartID}= cartItem;
    const dispatch= useDispatch()
    return (
        <div className="flex items-center justify-around">
            <img src={image} alt={title} className="h-20 w-20 object-cover rounded-lg"/>
                {/* Title - Color */}
            <div>
                <h1>{title}</h1>
                <div className="flex items-center">
                    <p>Colors</p>
                        <p className="badge h-6 w-6 mr-2 ml-2"
                         style={{backgroundColor:productColor}} ></p>
                </div>
            </div>
            {/* Amount */}
            <div className="flex flex-col items-center justify-center">
                <p>Amount</p>
                <select id="amount" value={amount} className="select select-sm select-bordered"
                onChange={(e)=>dispatch(editItem({cartID, amount:parseInt(e.target.value)}))}>
                    {generateAmountOptions(amount+5)}
                </select>
                <button className="btn btn-ghost text-primary" onClick={()=>dispatch(removeItem(cartID))}>remove</button>
            </div>
            {/* Amount */}
            <p>{formatPrice(price)}</p>
        </div>
    )
}
export default CartItem;