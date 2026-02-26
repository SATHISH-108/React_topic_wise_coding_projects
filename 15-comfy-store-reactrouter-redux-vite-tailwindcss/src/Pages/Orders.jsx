import React from "react";
import { ComplexPaginationContainer, OrdersList, SectionTitle } from "../components/index";
import { customFetch } from "../utils/index";
import {toast} from "react-toastify"
import { useLoaderData } from "react-router-dom";

export const loader=(store)=>async ({request})=>{
  const user= store.getState().user.user
  const {cartItems, numItemsInCart, orderTotal}=store.getState().cart
  // console.log(request)
 if(!user){
  toast.warn("You must logged in to view orders")
  return redirect("/login")
 }
 const params= Object.fromEntries([
  ...new URL(request.url).searchParams.entries()
 ])
 console.log(params) // {page:733}

 try{
//example
  // await axios.get("/api/subscription/plan/user/", {
//     headers: {
//       "Authorization": 'Bearer ' + token,
//   },
//   params: {
//       "email": userEmail,
//       "createdAt": createdAt,
//   }
// });
  const response = await customFetch.get("/orders", {params, headers:{
    Authorization : `Bearer ${user.token}`,
  }
 })
 console.log(response) 
 // {data:[{id:12490,attributes:{address:Hyderabad, name:"sathish", numItemsCart:10, ....} },
 // {id:12488, attributes:{name:"sathish", numItemsInCart:15, ....}},{},{},....],
 //if user is demoUser =>//  meta:{pagination:{page:733, pageCount:725, pageSize:10, total:7244}}}
 //if user is logined with proper details like (email: sathishfrontend@gmail.com, password:Sathishfrontend@) //meta:{pagination:{page: 1, pageSize: 10, pageCount: 1, total: 3}}
 return {orders:response.data.data, meta:response.data.meta}
 }
 catch(error){
   if(error.response.status === 400 ){
         const errorMessage= error.response.data.error.message || "there was an error placing your order"
         toast.error(errorMessage)
     }
     else if (error.response.status === 401 || 403){
         const errorMessage= error.response.data.error.message || "there was an error placing your order"
         toast.error(errorMessage)
         return redirect("/login")
     }
     return null;
 }
}
const Orders = () => {
  // console.log(useLoaderData())
  const {meta}= useLoaderData()
  if(meta.pagination.total < 1){
    return <SectionTitle text="please make an order"/>
  }
  return(
    <div>
      <SectionTitle text="Your Orders"/>
      <OrdersList/>
      <ComplexPaginationContainer/>
    </div>
  ) 
};

export default Orders;
