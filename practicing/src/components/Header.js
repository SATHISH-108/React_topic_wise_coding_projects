import React from "react";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <div className=" bg-green-500 text-center  md:text-end  text-red-700 align-items">
      <Link to="/login link ">Sing In / Demo User</Link>
      <Link to="/login link">Sing Out</Link>
    </div>
  );
}
