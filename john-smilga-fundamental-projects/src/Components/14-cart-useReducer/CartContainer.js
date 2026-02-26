import CartItem from "./CartItem";
import { useGlobalContext } from "./Context";
import cartItems from "./data";
const CartContainer = () => {
  const { clearCart, cart, totalCost } = useGlobalContext();
  // console.log(cart);
  if (cart.length === 0) {
    return (
      <center>
        <p>Your Cart Is Empty</p>
      </center>
    );
  }
  return (
    <center>
      {cart.map((eachItem) => (
        <CartItem key={eachItem.id} item={eachItem} />
      ))}
      <footer>
        <hr />
        <h5>
          Total <span>${totalCost}</span>
        </h5>
        <button onClick={clearCart}>Clear Cart</button>
      </footer>
    </center>
  );
};

export default CartContainer;
