//In the Redux UseSelector() method is used for accessing the state.


import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBarsStaggered } from "react-icons/fa6";
import { BsCart3 } from "react-icons/bs";
import { NavLinks } from "./index";
import { BsSunFill, BsMoonFill } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/user/userSlice";


// const themes={
//   winter:"winter", dracula:"dracula"
// }
// const getThemeFromLocalStorage=()=>{
//   return localStorage.getItem("theme") || themes.winter
// }
const Navbar = () => {
  // 1. without using local storage
  // const [theme, setTheme] = useState(themes.winter);
  // 2. another method to get theme from local storage
  // const [theme, setTheme] = useState(getThemeFromLocalStorage());
  const dispatch = useDispatch();
  const handleTheme = () => {
    //3.you can use dispatch(toggleTheme()) when you are using redux for theme.
    dispatch(toggleTheme());
    // const newTheme = theme === themes.winter ? themes.dracula : themes.winter;
    // setTheme(newTheme);
    //you can write document.documentElement.setAttribute("data-theme", theme) before setTheme(theme) or after setTheme(theme)
    // document.documentElement.setAttribute("data-theme", newTheme);
    // If you writer ("data-theme", theme) it takes 1 sec time to work when you are first time 
    // if you write  document.documentElement.setAttribute("data-theme", newTheme); it work's immediately. it is best practice.
  };
  // useEffect(() => {
  //   document.documentElement.setAttribute("data-theme", theme);
  //   localStorage.setItem("theme", theme);
  // }, [theme]);

  //OR
  
//MYCODE 
// you can write without using useEffect (working)
// const handleTheme = () => {
//   const newTheme = theme === themes.winter ? themes.dracula : themes.winter;
//   setTheme(newTheme);
//   document.documentElement.setAttribute("data-theme", newTheme);
//   localStorage.setItem("theme", newTheme);
// };

  const { numItemsInCart } = useSelector((state) => state.cart);

  return (
    <nav className="bg-base-200">
      <div className="navbar align-element">
        {/* navbar-start */}
        <div className="navbar-start">
          {/* TITLE */}
          <NavLink
            to="/"
            className="hidden lg:flex  btn btn-primary items-center text-3xl"
          >
            C
          </NavLink>
          {/* DROPDOWN MOBILE*/}
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              <FaBarsStaggered className="h-6 w-6" />
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-200 rounded-box w-52"
            >
              <NavLinks />
            </ul>
          </div>
        </div>
        {/* navbar-center (desktop) */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal">
            <NavLinks />
          </ul>
        </div>
        {/* Navbar-end */}
        <div className="navbar-end">
          {/* THEME SETUP */}
          <label className="swap swap-rotate">
            <input type="checkbox" onChange={handleTheme} />
            <BsSunFill className="swap-on h-4 w-4" />
            <BsMoonFill className="swap-off h-4 w-4" />
          </label>
          {/* CART LINK */}
          <NavLink to="/cart" className="btn btn-ghost btn-circle btn-md ml-4">
            <div className="indicator">
              <BsCart3 className="h-6 w-6" />
              <span className="badge badge-sm badge-primary indicator-item">
                {numItemsInCart}
              </span>
            </div>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
