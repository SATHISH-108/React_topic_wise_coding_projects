import {nanoid} from "nanoid"
import { NavLink } from "react-router-dom"
const navLinks=[
    {id:nanoid(), name:"Home", url:"/"}, 
    {id:nanoid(), name:"About", url:"about"}, 
    {id:nanoid(), name:"Products", url:"products"}, 
    {id:nanoid(), name:"Cart", url:"cart"}, 
    {id:nanoid(), name:"Checkout", url:"checkout"}, 
    {id:nanoid(), name:"Orders", url:"orders"}, 
]
const NavLinks=()=>{
    return (
        <>
            {navLinks.map((item)=>{
                const {id, name, url}= item;
                return (
                    <li key={id}>
                        <NavLink to={url}>{name}</NavLink>
                        </li>
                )
            })}
        </>
    )
}
export default NavLinks