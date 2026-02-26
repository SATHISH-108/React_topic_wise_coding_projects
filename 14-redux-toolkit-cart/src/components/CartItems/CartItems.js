import { useDispatch, useSelector } from "react-redux";
import { ChervronDown, ChervronUp } from "../../icons";
import {
  removeItem,
  incrementItem,
  decrementItem,
} from "../../Features/CartSlice/CartSlice";
import { openModal } from "../../Features/ModalSlice/ModalSlice";
import "./CartItems.css";
const CartItems = () => {
  const { cartItems } = useSelector((store) => store.cart);
  const { total, amount } = useSelector((store) => store.cart);
  const dispatch = useDispatch();
  if (amount < 1) {
    return (
      <center>
        <h4>Your Bag Is Empty ...</h4>
      </center>
    );
  }
  return (
    <div className="cartitems-container">
      {cartItems.map((item) => {
        const { id, title, price, img, amount } = item;
        return (
          <div key={id} className="cartitem-list">
            <img src={img} alt={title} className="item-image" />
            <div className="cartitem-content">
              <h4>{title}</h4>
              <p>{price}</p>
              <button
                className="remove-button"
                onClick={() => dispatch(removeItem(id))}
              >
                Remove
              </button>
            </div>
            <div>
              <p onClick={() => dispatch(incrementItem(id))}>
                <ChervronUp />
              </p>
              <p>{amount}</p>
              <p onClick={() => dispatch(decrementItem(id))}>
                <ChervronDown />
              </p>
            </div>
          </div>
        );
      })}
      <hr />
      <footer className="footer-container">
        <div className="total-amount-container">
          <p>Total</p>
          <p>$ {total.toFixed(2)}</p>
        </div>
        <button
          className="clear-cart-button"
          onClick={() => dispatch(openModal())}
        >
          Clear Cart
        </button>
      </footer>
    </div>
  );
};
export default CartItems;
