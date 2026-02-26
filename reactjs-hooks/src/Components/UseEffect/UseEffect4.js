import React, { useEffect, useState } from "react";
let url = "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=";
export default function UseEffect4() {
  const [drinksData, setDrinksData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState({ status: false, msg: "" });
  // console.log(searchTerm);
  const getData = async (url) => {
    setLoading(true);
    setIsError({ status: false, msg: "" });
    try {
      let response = await fetch(url);
      //   let data = await response.json();
      //   const { drinks } = data;
      //   console.log(drinks);
      //or
      //   setDrinksData(data.drinks);

      // or
      let { drinks } = await response.json();
      setDrinksData(drinks);
      setLoading(false);
      setIsError({ status: false, msg: "" });
      // console.log(drinks);
      if (!drinks) {
        throw new Error("Page Not Found");
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      setIsError({
        status: true,
        msg: error.message || "Something went wrong !",
      });
    }
  };
  useEffect(() => {
    let correctUrl = `${url}${searchTerm}`;
    getData(correctUrl);
  }, [searchTerm]);

  return (
    <div>
      <form>
        <input
          type="search"
          placeholder="Search something new.."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </form>
      <hr />
      <hr />
      {loading && !isError.status && <h3>Loading...</h3>}
      {isError.status && <h3 style={{ color: " red" }}>{isError.msg}</h3>}
      {!loading && !isError.status && (
        <ul style={{ display: "flex", height: "100vh" }}>
          {drinksData.map((each) => {
            const { idDrink, strDrink, strDrinkThumb } = each;
            return (
              <div key={idDrink} style={{ padding: "10px" }}>
                <img
                  src={strDrinkThumb}
                  alt={strDrink}
                  style={{ width: "250px", height: "100px" }}
                />
                <h3>{strDrink}</h3>
              </div>
            );
          })}
        </ul>
      )}
    </div>
  );
}
