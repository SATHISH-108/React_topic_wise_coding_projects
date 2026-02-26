import React from "react";
import { useRouteError } from "react-router-dom";

const SinglePageError = () => {
  // const error = useRouteError();
  console.log(useRouteError());
  const { message } = useRouteError();
  //   console.log(error);
  // return <h3>{message}</h3>;
  return (
    <center>
      <h2>There was an error...</h2>;
    </center>
  );
};

export default SinglePageError;
