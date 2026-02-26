import React from "react";
import "./CountriesImages.css";
const CountriesImages = ({ item, removeItemHandler }) => {
  const { imageURL, name, id } = item;
  return (
    <div key={id} className="countries-image-container">
      <img src={imageURL} alt="thumbnail" />
      <div className="countries-image-content-container">
        <p>{name}</p>
        <button onClick={() => removeItemHandler(id)}>Remove</button>
      </div>
    </div>
  );
};

export default CountriesImages;
