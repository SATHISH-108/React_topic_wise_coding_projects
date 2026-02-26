import { createBrowserRouter, RouterProvider, } from "react-router-dom"
import { HomeLayout, Landing, About, Products, SingleProduct, Orders, Checkout, Register, Login, Cart, Error } from "./Pages/index"
import { ErrorElement } from "./components/index"
//Loader
import { loader as LandingLoader } from "./Pages/Landing"
import { loader as ProductsLoader } from "./Pages/Products"
import { loader as singlePageLoaer } from "./Pages/SingleProduct"
import { loader as checkoutLoader } from "./Pages/Checkout"
import { loader as ordersLoader } from "./Pages/Orders"

//Action
import { action as checkoutAction } from "./components/CheckoutForm"
import { action as loginAction } from "./Pages/Login"
import { action as registerAction } from "./Pages/Register"

import store from "./Features/store"

export const router = createBrowserRouter([
  {
    path: "/", element: <HomeLayout />, errorElement:<Error/>,
    children: [
      { index: true, element: <Landing />, loader: LandingLoader , errorElement:<ErrorElement/>},
      { path: "about", element: <About /> },
      { path: "products", element: <Products />, loader: ProductsLoader ,errorElement:<ErrorElement/> },
      {
        path: "products/:productId", element: <SingleProduct />,
        loader: singlePageLoaer , errorElement:<ErrorElement/>
      },
      { path: "cart", element: <Cart /> },
      { path: "checkout", element: <Checkout />, loader: checkoutLoader(store), action: checkoutAction(store) , errorElement:<Error/>},
      { path: "orders", element: <Orders />, loader: ordersLoader(store), errorElement:<Error/> }
    ]
  },
  { path: "/register", element: <Register />, action: registerAction(store), errorElement:<Error/>},
  { path: "/login", element: <Login />, action: loginAction(store) ,errorElement:<Error/>},
]
)

function App() {
  return <RouterProvider router={router} />

}

export default App
