import React from "react";
import { useRouteError, Link } from "react-router-dom";
const PageNotFound = () => {
  const error = useRouteError();
  // console.log(error);
  if (error.status === 404) {
    return (
      <div>
        <h3>Ohh!</h3>
        <p>We can't seem to find page you are looking for</p>
        <Link to="/">Back Home</Link>
      </div>
    );
  }
  return (
    <div>
      <h2>Something went wrong...</h2>
    </div>
  );
};

export default PageNotFound;
