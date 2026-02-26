import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const NavLinkStyle = (obj) => {
    const { isActive } = obj;
    // console.log(obj);
    return {
      textDecoration: "none",
      color: isActive ? "red" : "",
      fontWeight: isActive ? "bold" : "none",
    };

    // return {
    //     textDecoration: isActive ? "none" : "underline",
    //     color: isActive ? "red" : "",
    //     fontWeight: isActive ? "bold" : "none",
    //   };
  };
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        backgroundColor: "#fdfbf2",
      }}
    >
      <h1>Mix Master</h1>
      <div style={{ width: "400px" }}>
        <NavLink to="/" style={NavLinkStyle}>
          Home
        </NavLink>
        &nbsp; &nbsp;
        <NavLink to="/about" style={NavLinkStyle}>
          About
        </NavLink>{" "}
        &nbsp; &nbsp;
        <NavLink to="/newsletter" style={NavLinkStyle}>
          NewsLetter
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
