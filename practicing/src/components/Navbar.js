import React, { useState } from "react";
import { NavLinks } from "../components/index";
import { NavLink } from "react-router-dom";
import { Cart } from "./Pages/index";
import { FaShoppingCart } from "react-icons/fa";
import { IoIosSunny, IoIosMoon } from "react-icons/io";
import { FaBarsStaggered } from "react-icons/fa6";
export default function Navbar() {
  const [theme, setTheme] = useState(false);
  let themeStatus = !theme;
  const changeThemeHandler = () => {
    // document.body.classList.toggle("dark-theme");
    //or
    document.body.classList.toggle("dark-theme");
    setTheme(themeStatus);
  };
  return (
    //   <div
    //     className="flex justify-center items-center bg-blue-500 md:justify-end
    // align-items"
    //   >
    <div className="bg-blue-500 flex sm:justify-center xl:justify-end align-items">
      {/* TITLE */}
      <NavLink
        to="/"
        className="btn btn-secondary text-white h-8 w-8 hidden xl:flex"
      >
        C
      </NavLink>
      <div className="dropdown">
        <label tabIndex={0} className="btn btn-ghost xl:hidden">
          <FaBarsStaggered className="h-6 w-6" />
        </label>
        <ul className="dropdown-content menu bg-blue-200 " tabIndex={0}>
          <NavLinks />
        </ul>
      </div>
      <div className="hidden xl:flex">
        <NavLinks />
      </div>

      <NavLink to="/cart" className="btn btn-ghost btn-circle btn-primary">
        <div className="indicator">
          <FaShoppingCart className="h-5 w-5" />
          <span className="indicator-item text-white">8</span>
        </div>
      </NavLink>
      <div>
        <button
          className="btn btn-circle btn-ghost"
          onClick={() => changeThemeHandler()}
        >
          {theme ? (
            <IoIosSunny className="h-6 w-6 text-black" />
          ) : (
            <IoIosMoon className="h-6 w-6 text-black" />
          )}
        </button>
      </div>
    </div>
  );
}
