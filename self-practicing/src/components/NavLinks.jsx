import React from "react";
import { nanoid } from "nanoid";
import { NavLink } from "react-router-dom";
export const links = [
  { id: nanoid(), url: "/", text: "home" },
  { id: nanoid(), url: "about", text: "about" },
  { id: nanoid(), url: "products", text: "products" },
  { id: nanoid(), url: "cart", text: "cart" },
  { id: nanoid(), url: "checkout", text: "checkout" },
  { id: nanoid(), url: "orders", text: "orders" },
];
const NavLinks = () => {
  return (
    <>
      {links.map((link) => {
        const { id, url, text } = link;
        return (
          <li key={id}>
            <NavLink to={url} className="capitalize">
              {text}
            </NavLink>
          </li>
        );
      })}
    </>
  );
};

export default NavLinks;
