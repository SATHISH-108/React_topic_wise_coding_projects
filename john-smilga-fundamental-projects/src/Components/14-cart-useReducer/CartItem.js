import { useGlobalContext } from "./Context";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
const CartItem = ({ item }) => {
  const { removeItem, increase, decrease } = useGlobalContext();
  const { id, title, price, img, amount } = item;
  return (
    <div
      key={id}
      style={{
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
      }}
    >
      <img src={img} alt={title} style={{ height: "60px", width: "100px" }} />
      <div>
        <h5>{title}</h5>
        <p>{price}</p>
        <button onClick={() => removeItem(id)}>Remove</button>
      </div>
      <div>
        <FaChevronUp onClick={() => increase(id)} />
        <p>{amount}</p>
        <FaChevronDown onClick={() => decrease(id)} />
      </div>
    </div>
  );
};
export default CartItem;
