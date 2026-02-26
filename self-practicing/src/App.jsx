import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {
  Cart,
  Checkout,
  Home,
  HomeLayout,
  Orders,
  Products,
  About,
  Register,
  Login,
  PageNotFound,
  SingleProduct,
} from "./Pages/index.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <PageNotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "products", element: <Products /> },
      { path: "product/:productId", element: <SingleProduct /> },
      { path: "cart", element: <Cart /> },
      { path: "checkout", element: <Checkout /> },
      { path: "orders", element: <Orders /> },
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
]);

const App = () => {
  return <RouterProvider router={router} />;
};
export default App;
