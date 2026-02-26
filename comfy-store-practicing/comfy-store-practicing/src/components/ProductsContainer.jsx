import { useState } from "react"
import { useLoaderData } from "react-router-dom"
import { ProductsGrid, ProductsList, SectionTitle } from "./index"
import { IoGrid ,IoList} from "react-icons/io5";
const ProductsContainer = () => {
    const [layout, setLayout]= useState("grid")
    const { data, meta } = useLoaderData()
    return (
        <div className="mt-5">
        <div className="border-b border-base-300 flex items-center justify-between">
            <h1>{data.length}{data.length > 1 ? "Products" : "Product"}</h1>
           <div className="pr-20">
            <IoGrid className={`btn btn-md mr-2 ${layout === "grid" && "btn-primary btn-circle"}`} onClick={()=>setLayout("grid")}/>
            <IoList className={`btn btn-md ${layout === "list" && "btn-primary btn-circle"}`} onClick={()=>setLayout("list")}/>
        </div>
        </div>
        {data.length === 0 && <SectionTitle text= "There is no products"/>}
        {layout=== "grid" ? <ProductsGrid/> : <ProductsList/>}
        </div>
    )
}
export default ProductsContainer