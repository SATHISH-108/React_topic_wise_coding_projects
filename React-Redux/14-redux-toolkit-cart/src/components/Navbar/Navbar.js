import { useSelector } from "react-redux";
import { ShoppingBag } from "../../icons";
import "./Navbar.css";
const Navbar = () => {
  const { cartItems, amount, price } = useSelector((store) => store.cart);
  return (
    <div className="navbar-container">
      <h4>useReducer</h4>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly",
        }}
      >
        <ShoppingBag />
        <p>{amount}</p>
      </div>
    </div>
  );
};
export default Navbar;
