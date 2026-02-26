import { CartItemsList, CartTotals, SectionTitle } from "../components/index";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
const Cart = () => {
  // const user = null;
  const user = useSelector((state) => state.user.user);
  //console.log(user) // here you can get object in the object there is a username {..., username:""}
  const { numItemsInCart } = useSelector((state) => state.cart);
  if (numItemsInCart === 0) {
    return <SectionTitle text="Your cart is empty.." />;
  }
  return (
    <>
      <SectionTitle text="Shopping Cart" />
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <CartItemsList />
        </div>
        <div className="lg:col-span-4 lg:pl-4">
          <CartTotals />
          {user ? (
            <Link
              to="/checkout"
              className="btn btn-primary btn-block mt-8 capitalize"
            >
              proceed to checkout
            </Link>
          ) : (
            <Link
              to="/login"
              className="btn btn-primary btn-block mt-8 capitalize"
            >
              please login
            </Link>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
