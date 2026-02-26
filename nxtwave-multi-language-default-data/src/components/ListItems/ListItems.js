import React from "react";
import "./ListItems.css";

const ListItems = ({ item, language }) => {
  const { id, imageUrl, buttonText, imageAltText } = item;
  return (
    <div key={id}>
      {language === buttonText && (
        <img src={imageUrl} alt={imageAltText} className="image" />
      )}
    </div>
  );
};

export default ListItems;
