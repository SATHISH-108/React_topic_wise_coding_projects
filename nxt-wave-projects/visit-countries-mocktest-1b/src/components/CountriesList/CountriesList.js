import React from "react";
import "./CountriesList.css";
const CountriesList = ({ item, vistHandler }) => {
  const { name, id, isVisited } = item;
  const navLinkStyle = (obj) => {
    console.log(obj);
  };
  return (
    <div key={id} className="country-list">
      <p>{name}</p>
      <button
        onClick={() => vistHandler(id)}
        style={{
          backgroundColor: isVisited ? "" : "#3b82f6",
          border: isVisited ? "" : "transparent",
          color: isVisited ? "#94a3b8" : "#ffffff",
        }}
      >
        {isVisited ? "Visited" : "Visit"}
      </button>
    </div>
  );
};

export default CountriesList;
