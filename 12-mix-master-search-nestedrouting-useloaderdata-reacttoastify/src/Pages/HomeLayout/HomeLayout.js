import React from "react";
import { Outlet, useNavigation } from "react-router-dom";
import { Navbar } from "../index";
const HomeLayout = () => {
  // console.log(useNavigation());
  // const {state}=useNavigation()
  const navigate = useNavigation();
  // console.log(navigate);
  const isPageLoading = navigate.state === "loading";
  // console.log(isPageLoading);
  const value = "some value";
  return (
    <div>
      <Navbar />
      {isPageLoading ? <div>Loading...</div> : <Outlet context={{ value }} />}
      {/* {isPageLoading ? <div> Loading... </div> : <Outlet value={value} />}  it's not working */}
    </div>
  );
};

export default HomeLayout;
