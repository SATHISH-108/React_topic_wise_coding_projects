import { BsCartPlus } from "react-icons/bs";
import { useGlobalContext } from "./Context";
const Navbar = () => {
  const { totalAmount } = useGlobalContext();
  return (
    <div
      style={{
        backgroundColor: "black",
        padding: "1px",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
      }}
    >
      <h4>UseReducre</h4>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BsCartPlus />
        <div>
          <p>{totalAmount}</p>
        </div>
      </div>
    </div>
  );
};
export default Navbar;
