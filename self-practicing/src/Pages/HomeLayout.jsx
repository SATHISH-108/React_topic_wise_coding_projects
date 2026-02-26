import React from "react";
import { Outlet } from "react-router-dom";
import { Header, Navbar } from "../components/index";
const HomeLayout = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <section>
        <Outlet />
      </section>
    </div>
  );
};

export default HomeLayout;
