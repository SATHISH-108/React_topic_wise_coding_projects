import React from "react";
import { Header, Navbar } from "../../components/index";
import { Outlet } from "react-router-dom";
export default function HomeLayout() {
  return (
    <div>
      <Header />
      <Navbar />
      <div>
        <Outlet />
      </div>
    </div>
  );
}
