import React from "react";
import { NavLink } from "react-router-dom";
const Header = () => {
  return (
    <nav className="bg-neutral py-2">
      <div className="text-neutral-50 flex items-center justify-center gap-x-8">
        <NavLink to="/login">Sign in / Guest</NavLink>
        <NavLink to="/register">Create Account</NavLink>
      </div>
    </nav>
  );
};

export default Header;
