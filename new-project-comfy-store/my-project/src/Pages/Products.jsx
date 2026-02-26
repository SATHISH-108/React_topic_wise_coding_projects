// import { Filters, ProductsContainer, PaginationContainer } from "../components/index"
// import { customFetch } from "../utili"
// export const loader= async({request})=>{
//     // const params=[...new URL(request.url).searchParams.entries()]
//     // console.log(params)
//     const params= Object.fromEntries([... new URL(request.url).searchParams.entries()])
//     console.log(params)
//     let response= await customFetch("/products")
//     const data= response.data.data
//     const meta= response.data.meta
//     return { data, meta, params}
// }
// const Products=()=>{
    
//     return (
//         <div>
//             <Filters/>
//             <ProductsContainer/>
//             <PaginationContainer/>
//         </div>
//     )
// }
// export default Products



import { PaginationContainer, ProductsContainer, Filters } from "../components";
import { customFetch } from "../utili/index";
let url = "/products";
export const loader = async ({ request }) => {
  const params = Object.fromEntries([
    ...new URL(request.url).searchParams.entries(),
  ]);

  const response = await customFetch("/products");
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
