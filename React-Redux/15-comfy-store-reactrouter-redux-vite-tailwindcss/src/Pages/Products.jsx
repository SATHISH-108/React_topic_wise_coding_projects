import { PaginationContainer, ProductsContainer, Filters } from "../components";
import { customFetch } from "../utils";
let url = "/products";
export const loader = async ({ request }) => {
  // step-1 const params= request.url
  //  console.log(params); //you can get the url like http://localhost:5173/products
  // step-2  const params= new URL (request.url)// { host: 'localhost:5173', searchParams:URLSearchParams {size: 0}, ...}
  // console.log(params); //it returns object in the object you can get the searchParams like {size:5} or {size:0}
  //step-3 const params = new URL(request.url).searchParams 
  // console.log(params); //URLSearchParams {size: 5} //if you click on search button you get {size:5} if not {size:0}
  //URLSearchParams {search: "sathish", category: "all", company: "all", order: "a-z", price: "100000"} //(after click on search button)

  // step- 3
  // console.log([... params])
  // you can get the below scenario if we console.log([... params]) like array of arrays.
  //  [
  // ["search": "sathish"],
  // ["category":"all"],
  // ["company" : "all"],
  // ["order" : "a-z"],
  // ["price": 100000]
  // ]

  //OR
  //step-3 const params = new URL(request.url).searchParams;
  // console.log(params); //{size: 5}
  // const search= params.get("search");
  // console.log(search); //sathish


  //Direct method //(Converting Array of Arrays into single object)
  const params = Object.fromEntries([
    ...new URL(request.url).searchParams.entries(),
  ]);

  // Converting array of arrays into single object
  // [
  // ["search": "sathish"],
  // ["category":"all"],
  // ["company" : "all"],
  // ["order" : "a-z"],
  // ["price": 100000]
  // ]
  // {search:"sathish", category: "all", company:"all", order: "a-z", price:100000}
  // console.log(params);

  const response = await customFetch(url, { params });
  // console.log(response);
  //OR
  // const response = await customFetch("/products");
  const products = await response.data.data;
  const meta = await response.data.meta;
  // console.log(response);
  // console.log(params)
  return { products, meta, params };
};
const Products = () => {
  return (
    <div>
      <Filters />
      <ProductsContainer />
      <PaginationContainer />
    </div>
  );
};

export default Products;
