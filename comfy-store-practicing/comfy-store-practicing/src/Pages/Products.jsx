import { useLoaderData } from "react-router-dom"
import { Filters, ProductsContainer, PaginationContainer, SectionTitle } from "../components/index"
import { customFetch } from "../Utilies/index"
let url="/products"
export const loader=async({request})=>{
    const params= Object.fromEntries([...new URL(request.url).searchParams.entries()])
    // console.log(params)
    let response= await customFetch(url, {params})
    // console.log(response)
    return {data:response.data.data, meta:response.data.meta, params}
}
const Products=()=>{
    const {data, meta}=useLoaderData()
    return (
        <div>
            <Filters/>
            <ProductsContainer/>
            <PaginationContainer/>
        </div>
    )
}
export default Products