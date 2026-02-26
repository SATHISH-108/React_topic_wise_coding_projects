import { NavLink } from "react-router-dom";
import { NavLinks } from "./index"
import { useDispatch } from "react-redux";
import { IoSunnyOutline, IoMoon, IoCartOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { useSelector } from "react-redux";
import { toggleTheme } from "../Features/UserSlice";
const Navbar = () => {
    const { user, theme } = useSelector((state) => state.user)
    const { numItemsInCart } = useSelector((state) => state.cart)
    const dispatch = useDispatch()
    return (
        <div className="navbar bg-base-300 pr-24 pl-24">
            <div className="navbar-start">  {/* Navbar-first */}
                <NavLink to="/" className="btn btn-primary btn-sm hidden lg:block text-center" >C</NavLink>
                <div className="lg:hidden dropdown">{/* Mobile View Hamburger Icon */}
                    <label tabIndex={0} className="btn btn-ghost">
                        <GiHamburgerMenu className="w-6 h-6" />
                    </label>
                    {/* drop down  */}
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-200 rounded-box w-52">
                        <NavLinks />
                    </ul>
                </div>
            </div>
            <div className="navbar-center hidden lg:block">   {/* Navbar-center */}
                <ul className="menu menu-horizontal">
                    <NavLinks />
                </ul>
            </div>
            <div className="navbar-end ">
                {/* Theme */}
                <label onClick={() => dispatch(toggleTheme())}>
                    {theme === "winter" ?
                        <IoSunnyOutline className="w-7 h-7" />
                        : <IoMoon className="w-7 h-7" />}
                </label>
                <div>  {/* Cart */}
                    <p>{numItemsInCart}</p>
                    <IoCartOutline  className="w-6 h-6" />
                </div>
            </div>
        </div>

    )
}
export default Navbar;