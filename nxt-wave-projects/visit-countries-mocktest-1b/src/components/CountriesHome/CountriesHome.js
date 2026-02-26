import { useState } from "react";
import "./CountriesHome.css";
import CountriesData from "../CountriesData/CountriesData";
import CountriesList from "../CountriesList/CountriesList";
import CountriesImages from "../CountriesImages/CountriesImages";
const CountriesHome = () => {
  const [countries, setCountries] = useState(CountriesData);
  //   console.log(countries);
  const visitHandler = (id) => {
    let visitedCountry = countries.map((item) => {
      if (item.id === id) {
        return { ...item, isVisited: !item.isVisited };
        // let updatedListItem = { ...item, isVisited: !item.isVisited };
        // return updatedListItem;
      } else {
        return item;
      }
    });
    // console.log(visitedCountry);
    setCountries(visitedCountry);
  };
  const filteredImagesOfCountries = countries.filter(
    (item) => item.isVisited !== false
  );
  const removeItemHandler = (id) => {
    const removeCountries = countries.map((item) => {
      if (item.id === id) {
        return { ...item, isVisited: !item.isVisited };
      } else {
        return item;
      }
    });
    setCountries(removeCountries);
  };
  return (
    <div className="countries-container">
      <h1>Countries</h1>
      <div className="countries-list-container">
        {countries.map((item) => (
          <CountriesList item={item} key={item.id} vistHandler={visitHandler} />
        ))}
      </div>
      <div>
        <h1>Visited Countries</h1>
        <div className="Countries-image-list-container">
          {filteredImagesOfCountries.length < 1 ? (
            <center>No Visited Countries View.</center>
          ) : (
            filteredImagesOfCountries.map((item) => (
              <CountriesImages
                item={item}
                key={item.id}
                removeItemHandler={removeItemHandler}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CountriesHome;
