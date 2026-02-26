import React from "react";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <center>
      <Link to="/">Home</Link> &nbsp; &nbsp;
      <Link to="/about">About</Link>&nbsp; &nbsp;
      <Link to="/products">Products</Link> &nbsp; &nbsp;
      <Link to="/login">Login</Link>&nbsp; &nbsp;
      <Link to="dashboard">Dashboard</Link>
    </center>
  );
}
