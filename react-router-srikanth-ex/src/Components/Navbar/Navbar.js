//5 Nested Routes srikanth racharla
import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../Authentication/Auth";
export default function Navbar() {
  // const navLinkStyles=(someObj)=>{
  // console.log(someObj)
  const { user, login, logout } = useAuth();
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
      <NavLink to="/contact" style={navLinkStyles}>
        Contact
      </NavLink>
      &nbsp; &nbsp;
      <NavLink to="/projects" style={navLinkStyles}>
        Projects
      </NavLink>
      &nbsp; &nbsp;
      <NavLink to="/users" style={navLinkStyles}>
        Users
      </NavLink>{" "}
      &nbsp; &nbsp;
      {user?.name && user?.email ? (
        <NavLink to="/logout" style={navLinkStyles} onClick={logout}>
          Logout
        </NavLink>
      ) : (
        <NavLink to="/login" style={navLinkStyles}>
          Login
        </NavLink>
      )}
    </center>
  );
}
