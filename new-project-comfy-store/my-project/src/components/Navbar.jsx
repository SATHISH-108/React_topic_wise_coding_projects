import { FaBarsStaggered } from "react-icons/fa6";
import { BsCart3 } from "react-icons/bs";
import { BsSunFill, BsMoonFill } from "react-icons/bs";
import { NavLinks } from "./index";
import { toggleTheme } from "../Features/User/UserSlice";
import { useDispatch, useSelector } from "react-redux";
import {NavLink} from "react-router-dom"
const Navbar=()=>{
    const dispatch= useDispatch()
const {theme}=useSelector((state)=>state.user)
const {numItemsInCart}= useSelector((state)=>state.cart)

    const handleTheme=()=>{
        dispatch(toggleTheme())
    }
    return (
      <div className="bg-base-300">
         <div className="flex items-center justify-around pt-2 pb-2 navbar">
           {/* C - logo */}
            <div className="navbar-start">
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
            {/* Desktop- NavLinks-Center */}
            {/* navbar-center (desktop) */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal">
            <NavLinks />
          </ul>
        </div>
            
          {/* Themes */}
       
          <div className="checkbox border-none" onClick={handleTheme}>
          {theme=== "winter" ? 
          <BsMoonFill  className="checkbox-item h-6 w-6"/> :
          <BsSunFill className="checkbox-item h-6 w-6"/>}
          </div>
          {/* Cart */}
          <div className="cart">
          <p className="cart-item">{numItemsInCart}</p>
          <BsCart3 className="h-6 w-6 cart-item"/>
          </div>
          </div>
        </div>
    
    )
}
export default Navbar;