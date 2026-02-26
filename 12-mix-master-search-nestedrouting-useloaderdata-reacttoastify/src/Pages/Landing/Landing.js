import { useLoaderData } from "react-router-dom";
import axios from "axios";
import CocktailList from "../../components/Cocktails/Cocktails";
import SearchInput from "../../components/SearchInput/SearchInput";
const cocktailSearchUrl =
  "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=";
// const searchInput = "margarita";

export const loader = async (data) => {
  const { request } = data;
  // console.log(request);
  const url = new URL(request.url);
  // console.log(url);
  const searchInput = url.searchParams.get("search") || "";
  // const searchInput = url.searchParams.get("search") || "";
  try {
    let response = await axios(`${cocktailSearchUrl}${searchInput}`);
    // console.log(response);
    let data = await response.data.drinks;
    return { data, searchInput };
  } catch (error) {
    console.log(error);
  }
};
const Landing = () => {
  // console.log(useLoaderData());
  const { data, searchInput } = useLoaderData();
  // console.log(data);
  // console.log(searchInput);

  return (
    <div>
      <SearchInput searchInput={searchInput} />
      <CocktailList data={data} searchInput={searchInput} />
    </div>
  );
};

export default Landing;
