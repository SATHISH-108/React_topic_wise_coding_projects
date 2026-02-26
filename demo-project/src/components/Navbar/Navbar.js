import React from "react";
import { NavLink, Link } from "react-router-dom";
export default function Navbar() {
  const navLinkStyles = ({ isActive }) => {
    return {
      textDecoration: isActive ? "none" : "underline",
      color: isActive ? "red" : "white",
      fontWeight: isActive ? "bold" : "normal",
    };
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-evenly",
        alignItems: "center",
        backgroundColor: "black",
        padding: "20px",
      }}
    >
      <Link to="./login">
        <img src="logo.svg" alt="Developer Logo" />
      </Link>
      <div>
        <NavLink to="/" style={navLinkStyles}>
          Home
        </NavLink>
        &nbsp; &nbsp;
        <NavLink to="/about" style={navLinkStyles}>
          About
        </NavLink>
        &nbsp; &nbsp; &nbsp; &nbsp;
        <NavLink to="/login" style={navLinkStyles}>
          Login
        </NavLink>
        &nbsp; &nbsp;
        <NavLink to="/dashboard" style={navLinkStyles}>
          Dashboard
        </NavLink>
      </div>
    </div>
  );
}
