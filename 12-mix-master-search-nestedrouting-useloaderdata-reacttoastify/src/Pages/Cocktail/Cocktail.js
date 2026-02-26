import React from "react";
import "./Cocktail.css";
import {
  useOutletContext,
  useLoaderData,
  Link,
  Navigate,
} from "react-router-dom";
import axios from "axios";
// const cocktailSearchUrl =
//   "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=";  It is Not work here.

const cocktailSearchUrl =
  "https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=";

export const loader = async (data) => {
  // const { params } = data;
  const { cocktailId } = data.params;
  // console.log(data);
  // console.log(cocktailId);
  let response = await axios(`${cocktailSearchUrl}${cocktailId}`);
  let drinks = await response.data;
  // console.log(response);
  return { drinks, cocktailId };
};
const Cocktail = () => {
  console.log(useOutletContext());
  const { drinks, cocktailId } = useLoaderData();
  console.log(drinks);
  if (!drinks) {
    // return <h2>something went wrong...</h2>;
    return <Navigate to="/" />;
  }
  return (
    <div>
      {drinks.drinks.map((item) => {
        const {
          idDrink,
          strAlcoholic,
          strCategory,
          strDrink,
          strDrinkThumb,
          strGlass,
          strIngredient3,
          strInstructions,
          // strIngredient1,
          // strIngredient2,
          // strIngredient4,
          // strInstructionsDE,
          // strInstructionsES,
          // strInstructionsIT,
        } = item;
        return (
          <center style={{ marginTop: "30px" }} key={idDrink}>
            <Link to="/">
              <button className="button">Back To Home</button>
            </Link>
            <br />
            <br />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-evenly",
              }}
            >
              <div>
                <img
                  src={strDrinkThumb}
                  alt={strIngredient3}
                  style={{ height: "300px", width: "400px" }}
                />
              </div>
              <div>
                <p>
                  <span className="drink-data">Name : </span> {strDrink}
                </p>
                <p>
                  <span className="drink-data">Category : </span> {strCategory}
                </p>
                <p>
                  <span className="drink-data">Info : </span> {strAlcoholic}
                </p>
                <p>
                  <span className="drink-data">Glass : </span> {strGlass}
                </p>
                <p>
                  <span className="drink-data">Instructions : </span>{" "}
                  {strInstructions}
                </p>
              </div>
            </div>
          </center>
        );
      })}
    </div>
  );
};

export default Cocktail;
