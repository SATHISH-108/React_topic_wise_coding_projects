import {nanoid} from "nanoid"
import { useSelector } from "react-redux"
import { NavLink } from "react-router-dom"
export const links=[
{id:nanoid(), text:"Home" , url:"/"}, 
{id:nanoid(), text:"About" , url:"about"}, 
{id:nanoid(), text:"Products", url:"products"}, 
{id:nanoid(), text:"Cart", url:"cart"}, 
{id:nanoid(), text:"Checkout" , url:"checkout"}, 
{id:nanoid(), text:"Orders", url:"orders"}
]

const NavLinks=()=>{
    const {user}=useSelector((state)=>state.user)
    return (
        <>
            {links.map((link)=>{
                const {id, text, url}= link;
                if((url === "checkout" || url=== "orders") && !user ) return null
                return (
                    <li key={id}>
                        <NavLink to={url}>{text}</NavLink>
                        </li>
                )
            })}
        </>
    )
}
export default NavLinks