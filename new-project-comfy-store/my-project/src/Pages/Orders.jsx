// import { useLoaderData , redirect} from "react-router-dom"
// import {toast} from "react-toastify"
// import { ComplexPaginationContainer, OrdersList, SectionTitle } from "../components/index"
// export const loader=(store)=>async ({request})=>{
//     const {user}= store.getState().user
//     if(!user){
//         toast.error("must logged into orders")
//         return redirect("/login")
//     }
//     const params =Object.fromEntries([...new URL(request.url).searchParams.entries()])
//     console.log(params)
// }
// const Orders=()=>{



//     return (
//         <div>
//             <SectionTitle text="your orders" className="capitalize"/>
//             <OrdersList/>
//             <ComplexPaginationContainer/>
//         </div>
//     )
// }
// export default Orders

import { redirect, useLoaderData } from "react-router-dom"
import {toast} from "react-toastify"
import { ComplexPaginationContainer, SectionTitle, OrdersList } from "../components/index"
import { customFetch } from "../utili"
export const loader = (store) => async ({ request }) => {
    const {user}= store.getState().user
    if(!user){
        toast.warn("You must logged in to view orders")
        return redirect("/login")
    }
    let params = Object.fromEntries([... new URL(request.url).searchParams.entries()])
    // console.log(params)
    try {
        let response = await customFetch.get("/orders", {
            params, headers: {
                Authorization: `Bearer ${user.token}`
            }
        })
        // console.log(response)
        return {data:response.data.data, meta:response.data.meta}
    }
    catch(error){
        if(error.status === 400){
            const errorMessage= error.response.data.error.message || "there was an error placing your order"
            toast.error(errorMessage)
        }
        else if(error.status === 401 || 403){
            const errorMessage= error.response.data.error.message || "there was an error placing your order"
            toast.error(errorMessage)
            return redirect("/login")
        }
    }
}
const Orders = () => {
    const {data, meta}= useLoaderData()
    return (
        <div>
            <SectionTitle text="your orders" />
            <OrdersList />
            <ComplexPaginationContainer />
        </div>
    )
}
export default Orders

