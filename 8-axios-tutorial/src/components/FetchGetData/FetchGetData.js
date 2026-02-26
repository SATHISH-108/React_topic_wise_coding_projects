//course-api.com - React Store Products
//https://www.course-api.com/react-store-products

// 1.Fetch
// if it is normal fetch method we use let data= await response.json()
// 2.Axios
//Here we can write axios(url) instead of fetch(url) then we get the response.
//here we are using axios method so we use let data= await response.data

import React, { useEffect, useState } from "react";
import axios from "axios";
let url = "https://www.course-api.com/react-store-products";
const FetchGetData = () => {
  const [userData, setUserData] = useState([]);
  const getData = async () => {
    try {
      let response = await axios(url);
      let data = await response.data;
      setUserData(data);
      console.log(data);
    } catch (error) {
      console.log(error.response);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      <h1>Axios Tutorial</h1>
      <p>First Request</p>
      <hr />
      <hr />
      <ul
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          flexWrap: "wrap",
        }}
      >
        {userData.map((item) => {
          const { category, description, id, image, name, price, shipping } =
            item;
          return (
            <div key={id}>
              <img
                src={image}
                alt={name}
                style={{ height: "150px", width: "200px" }}
              />
              <h3>{category}</h3>
              <p>{name}</p>
              <p>$ {price}</p>
              <p>{shipping}</p>
            </div>
          );
        })}
      </ul>
    </div>
  );
};

export default FetchGetData;
