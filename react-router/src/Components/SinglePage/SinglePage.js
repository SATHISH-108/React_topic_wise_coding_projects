import React from "react";
import { Link, useParams } from "react-router-dom";
import data from "../Data/Data";
// or
// import products from "../data";
export default function SinglePage() {
  console.log(useParams()); //returns an object in this object there is a productId  (id only)
  const { productId } = useParams();
  // here you can use data.find or products.find
  const product = data.find((eachProduct) => eachProduct.id === productId);
  const { image, name } = product;
  console.log(product);
  return (
    <center>
      {/* <h4>{productId}</h4> */}
      <img src={image} />
      <h3>{name}</h3>
      <Link to="/products">Back to Products</Link>
    </center>
  );
}
