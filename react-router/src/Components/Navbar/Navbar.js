//6 Protected Routes udemy
import React from "react";
import { NavLink } from "react-router-dom";
export default function Navbar() {
  // const navLinkStyles=(someObj)=>{
  // const {isActive}=someObj;
  const navLinkStyles = ({ isActive }) => {
    // console.log(isActive);
    return {
      textDecoration: isActive ? "none" : "underline",
      color: isActive ? "red" : "",
      fontWeight: isActive ? "bold" : "normal",
    };
  };
  return (
    // Inline styling
    // style={navLinkStyles} here navLinkStyles is a Function
    <center>
      <NavLink to="/" style={navLinkStyles}>
        Home
      </NavLink>
      &nbsp; &nbsp;
      <NavLink to="/about" style={navLinkStyles}>
        About
      </NavLink>
      &nbsp; &nbsp;
      <NavLink to="/products" style={navLinkStyles}>
        Products
      </NavLink>
      &nbsp; &nbsp;
      <NavLink to="/login" style={navLinkStyles}>
        Login
      </NavLink>
      &nbsp; &nbsp;
      <NavLink to="/dashboard" style={navLinkStyles}>
        Dashboard
      </NavLink>
    </center>
  );
}
