

import React, { useEffect } from "react";
import axios from "axios";
import authFetch from "../Axios/Interceptors";
let url = "https://www.course-api.com/react-store-products";
const Interceptors = () => {
  const getData = async () => {
    try {
      let response = await authFetch("/react-store-products");
      let data = await response.data;
      //   console.log(response);
      console.log(data);
    } catch (error) {
      console.log(error.response);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  return <div>Interceptors</div>;
};

export default Interceptors;
