import React from "react";
import { useRouteError } from "react-router-dom";

const PageNotFound = () => {
  const error = useRouteError();
  console.log(error);
  if (error.status === 404) {
    return (
      <div className="text-center ">
        <h1 className="text-5xl text-blue-600">404</h1>
        <p className="text-2xl capitalize text-blue-500">Page not found </p>
      </div>
    );
  }
  return <div>Something Went Wrong...</div>;
};

export default PageNotFound;
