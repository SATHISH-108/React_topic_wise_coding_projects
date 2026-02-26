import React from "react";
import { NavLink } from "react-router-dom";
import { FaBarsStaggered } from "react-icons/fa6";
import { FiShoppingCart } from "react-icons/fi";
import { NavLinks } from "./index";
const Navbar = () => {
  return (
    <div className="bg-base-300 py-2">
      <nav className="navbar align-element">
        <div className="navbar-start">
          <NavLink
            to="/"
            className="btn btn-primary hidden lg:flex items-center text-3xl"
          >
            C
          </NavLink>
        </div>
        {/* dropdown  mobile */}
        <div className="dropdown">
          <label tabIndex={0} className="lg:hidden btn btn-ghost">
            <FaBarsStaggered className="h-8 w-8" />
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content w-52 bg-base-200 rounded-box p-3 mt-4"
          >
            <NavLinks />
          </ul>
        </div>
        {/* Navbar-center Desktop */}
        <div className="navbar-center">
          <ul className="hidden lg:flex items-center justify-center gap-x-4">
            <NavLinks />
          </ul>
        </div>

        <div className="navbar-end">
          <div className="indicator">
            <NavLink to="/cart" className="btn btn-ghost btn-circle">
              <FiShoppingCart className="h-6 w-6" />
              <span className="indicator-item badge badge-sm badge-primary p-3">
                8
              </span>
            </NavLink>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
