import { useLoaderData } from "react-router-dom"
import { IoGrid } from "react-icons/io5";
import { IoMdList } from "react-icons/io";
import { useState } from "react";
import {ProductsGrid, ProductsList} from "./index";
const ProductsContainer=()=>{
    const {meta, products, params }=useLoaderData()
    //  console.log(meta)
    const [layout, setLayout]=useState("grid")
    const activeStyles=(pattern)=>{
      return  `btn-sm btn btn-circle mr-2 ${pattern === layout ? " btn-primary" : "btn-ghost"}`
    }
    return (
        <div>
        <div className="border-b border-base-300 flex items-center justify-around">
            {products.length}{products.length>1 && " Products"}
            <div className="flex items-center justify-around">
            <IoGrid  onClick={()=>setLayout("grid")} className={activeStyles("grid")}/>
            <IoMdList onClick={()=>setLayout("list")} className={activeStyles("list")}/>
            </div>
        </div>
        {layout === "grid" ?
        <ProductsGrid/> :
        <ProductsList/>}
        </div>
    )
}
export default ProductsContainer