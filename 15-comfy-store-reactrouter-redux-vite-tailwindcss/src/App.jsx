import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {
  About,
  Cart,
  Checkout,
  Error,
  HomeLayout,
  Landing,
  Orders,
  Products,
  SingleProduct,
  Register,
  Login,
} from "./Pages/index";
import { ErrorElement } from "./components/index";

//loaders
import { loader as LandingLoader } from "./Pages/Landing";
import { loader as SingleProductLoader } from "./Pages/SingleProduct";
import { loader as ProductsLoader } from "./Pages/Products";
import {loader as checkoutLoader} from "./Pages/Checkout"
import {loader as ordersLoader} from "./Pages/Orders"
//actions
import {action as registerAction} from "./Pages/Register"
import { action as loginAction } from "./Pages/Login";
import {action as checkoutAction} from "./components/CheckoutForm"
import store from "./features/store"
//You can give any name ex:- routes (here it is variable)
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Landing />,
        errorElement: <ErrorElement />,
        loader: LandingLoader,
      },
      //no need to write forward slash : "/" (path:"/about") in children components.
      { path: "about", element: <About /> },
      {
        path: "products",
        element: <Products />,
        errorElement: <ErrorElement />,
        loader: ProductsLoader,
      },
      {
        path: "products/:productId",
        element: <SingleProduct />,
        errorElement: <ErrorElement />,
        loader: SingleProductLoader,
      },
      { path: "cart", element: <Cart /> },
      { path: "checkout", element: <Checkout />,errorElement:<Error/>, loader:checkoutLoader(store) , 
        action: checkoutAction(store)
      },
      { path: "orders", element: <Orders />, errorElement:<Error/>, loader:ordersLoader(store) },
    ],
  },
  { path: "/register", element: <Register />, errorElement:<Error/>, action:registerAction },
  { path: "/login", element: <Login />, errorElement:<Error/>, action:loginAction(store) },
]);
const App = () => {
  return <RouterProvider router={router} />;
  //here you should write router={routes} or router={router}
};
export default App;
