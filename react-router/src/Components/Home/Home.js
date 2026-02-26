import React from "react";
import { useNavigate } from "react-router-dom";
export default function Home() {
  const navigate = useNavigate();
  const navigateToSuccessPage = () => {
    navigate("/success");
  };
  return (
    <center>
      <h2>Home Page</h2>
      <button onClick={() => navigateToSuccessPage()}>submit</button>
      {/* or */}
      {/* <button onClick={navigateToSuccessPage}>Submit</button> */}
    </center>
  );
}
