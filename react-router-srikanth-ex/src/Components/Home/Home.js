import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Authentication/Auth";
export default function Home() {
  const navigate = useNavigate();
  const navigateToSuccessPage = () => {
    navigate("/success");
  };
  // const data = useAuth();
  // console.log(data);
  // or
  // console.log(useAuth());
  return (
    <center>
      <h2>Home Page</h2>
      <button onClick={() => navigateToSuccessPage()}>submit</button>
      {/* or */}
      {/* <button onClick={navigateToSuccessPage}>Submit</button> */}
    </center>
  );
}
