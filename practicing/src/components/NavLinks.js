import React from "react";
import { Home, Products, SingleItem, About } from "./Pages/index";
import { NavLink } from "react-router-dom";
export default function NavLinks() {
  const list = [
    { id: 1, path: "/", element: <Home /> },
    { id: 2, path: "about", element: <About /> },
    { id: 3, path: "products", element: <Products /> },
    { id: 4, path: "products/:id", element: <SingleItem /> },
  ];
  return (
    // <div className="flex  gap-4 text-white font-semibold">
    //or
    <div className="menu xl:menu-horizontal  gap-4 text-white font-semibold">
      {list.map((item) => {
        const { id, path, element } = item;
        return (
          <div key={id} className="flex">
            <NavLink to={path}>{element}</NavLink>
          </div>
        );
      })}
    </div>
  );
}
