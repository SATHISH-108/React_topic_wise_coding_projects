// npm install react-router-dom
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import ErrorElement from "./components/ErrorElement";
import { HomeLayout, Landing, About, Products, SingleProduct, Checkout, Orders, Error, Register, Login, Cart} from "./Pages/index";

//Loader
import {loader as landingLoader} from "./Pages/Landing"
import {loader as productsLoader} from "./Pages/Products"
import {loader as singlePageLoader} from "./Pages/SingleProduct"
import {loader as checkoutLoader} from "./Pages/Checkout"
import {loader as ordersLoader} from "./Pages/Orders"
//action
import {action as CheckoutAction} from "./components/CheckoutForm"
import {action as registerAction} from "./Pages/Register"
import {action as loginAction} from "./Pages/Login"

import store from "./Features/store";
const App=()=>{
  const routes= createBrowserRouter([
    {path:"/", element:<HomeLayout/>, errorElement:<Error/>, children:[
      {index:true, element:<Landing/>, loader:landingLoader, errorElement:<ErrorElement/>}, 
      {path:"about", element:<About/>}, 
      {path:"products", element:<Products/>, loader:productsLoader, ErrorElement:<ErrorElement/>}, 
      {path:"products/:productId", element:<SingleProduct/>, loader:singlePageLoader, ErrorElement:<ErrorElement/>}, 
      {path:"cart", element:<Cart/>},
      {path:"checkout", element:<Checkout/>, action:CheckoutAction(store), loader:checkoutLoader(store), errorElement:<Error/>}, 
      {path:"orders", element:<Orders/>, loader:ordersLoader(store), errorElement:<Error/>}
    ]},
    {path:"/register", element:<Register/>, action:registerAction, errorElement:<Error/>},
    {path:"/login", element:<Login/>, action:loginAction(store), errorElement:<Error/>}
  ])
 return <RouterProvider router={routes}/>
}
export default App;