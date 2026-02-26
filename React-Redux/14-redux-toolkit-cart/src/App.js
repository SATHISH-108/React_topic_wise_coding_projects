import { useEffect } from "react";
import { Navbar, CartItems, Modal } from "./components/index";
import { useSelector, useDispatch } from "react-redux";
import { calculateTotal, getCartItems } from "./Features/CartSlice/CartSlice";
import { RotatingLines } from "react-loader-spinner";
const App = () => {
  const dispatch = useDispatch();
  //You can use store or state
  const { cartItems, isLoading } = useSelector((store) => store.cart);
  const { isOpen } = useSelector((store) => store.modal);
  useEffect(() => {
    dispatch(calculateTotal());
  }, [cartItems]);
  useEffect(() => {
    dispatch(getCartItems("random"));
  }, []);
  if (isLoading) {
    return (
      <center>
        {/* <h4>Loading...</h4> */}
        <RotatingLines
          strokeColor="grey"
          strokeWidth="5"
          animationDuration="0.75"
          width="96"
          visible={true}
        />
      </center>
    );
  }
  return (
    <div>
      {isOpen && <Modal />}
      <Navbar />
      <CartItems />
    </div>
  );
};

export default App;
