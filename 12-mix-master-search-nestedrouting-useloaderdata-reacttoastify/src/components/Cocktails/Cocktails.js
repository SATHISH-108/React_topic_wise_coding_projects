import React from "react";
import { Link } from "react-router-dom";
import "./Cocktails.css";
const Cocktails = ({ data, searchInput }) => {
  if (!data) {
    return (
      <h2 style={{ textAlign: "center" }}>No matching cocktails found...</h2>
    );
  }
  return (
    <div className="list-items-container">
      {data.map((item) => {
        const { idDrink, strDrink, strDrinkThumb, strAlcoholic, strGlass } =
          item;
        return (
          <div key={idDrink} className="list-item">
            <img
              src={strDrinkThumb}
              alt={strDrink}
              style={{ height: "200px", width: "300px" }}
            />
            <strong>{strDrink}</strong>
            <p>{strGlass}</p>
            <p>{strAlcoholic}</p>
            <Link to={`${/cocktails/}${idDrink}`} key={idDrink}>
              <button className="button">More Details</button>
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default Cocktails;
