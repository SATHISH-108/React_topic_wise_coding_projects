import axios from "axios";
import React, { useEffect } from "react";
const productsUrl = "https://www.course-api.com/react-store-products";
const randomUserUrl = "https://randomuser.me/api";
const GlobalInstances = () => {
  const getData = async () => {
    try {
      let response1 = await axios(productsUrl);
      let response2 = await axios(randomUserUrl);
      let data1 = await response1.data;
      let data2 = await response2.data.results;
      console.log(data1);
      console.log(data2);
    } catch (error) {
      console.log(error.response);
    }
  };
  useEffect(() => {
    getData();
  });
  return <div>GlobalInstances</div>;
};

export default GlobalInstances;
