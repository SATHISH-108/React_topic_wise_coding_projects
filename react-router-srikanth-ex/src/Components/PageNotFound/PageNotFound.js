import React from "react";
// import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export default function PageNotFound() {
  const navigate = useNavigate();
  // const navigateToHome = () => {
  //   navigate("/");
  // };
  return (
    <center>
      <h2>404</h2>
      <p>PageNotFound</p>
      {/* <Link to="/">Back To Home</Link> */}
      {/* or */}
      {/* <button onClick={() => navigateToHome()}>Back to Home</button> */}
      {/* or */}
      <button onClick={() => navigate("/")}>Back to Home</button>
    </center>
  );
}
