import { NavLink } from "react-router-dom";
// import { nanoid } from "nanoid";
import { useSelector } from "react-redux";
// export const links = [
//   { id: nanoid(), url: "/", text: "home" },
//   { id: nanoid(), url: "about", text: "about" },
//   { id: nanoid(), url: "products", text: "products" },
//   { id: nanoid(), url: "cart", text: "cart" },
//   { id: nanoid(), url: "checkout", text: "checkout" },
//   { id: nanoid(), url: "orders", text: "orders" },
// ];
//OR

export const links = [
  { id: 1, url: "/", text: "home" },
  { id: 2, url: "about", text: "about" },
  { id: 3, url: "products", text: "products" },
  { id: 4, url: "cart", text: "cart" },
  { id: 5, url: "checkout", text: "checkout" },
  { id: 6, url: "orders", text: "orders" },
];

const NavLinks = () => {
  const user = useSelector((state) => state.user.user);
  // console.log(user);
  return (
    <>
      {links.map((link) => {
        const { id, url, text } = link;
        if ((url === "checkout" || url === "orders") && !user) return null;
     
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
