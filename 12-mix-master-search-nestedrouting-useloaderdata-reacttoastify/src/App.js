import { RouterProvider, createBrowserRouter } from "react-router-dom";
import {
  Landing,
  HomeLayout,
  NewsLetter,
  About,
  PageNotFound,
  SinglePageError,
  Cocktail,
} from "./Pages/index";
import { loader as landingLoader } from "./Pages/Landing/Landing";
import { loader as singleCocktailLoader } from "./Pages/Cocktail/Cocktail";
import { action as newsletterAction } from "./Pages/NewsLetter/NewsLetter";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      errorElement: <PageNotFound />,
      children: [
        {
          index: true,
          element: <Landing />,
          errorElement: <SinglePageError />,
          // errorElement: <h2>something went wrong...</h2>,
          loader: landingLoader,
        }, // index:true  means by default it will display
        {
          path: "/cocktails/:cocktailId",
          errorElement: <SinglePageError />,
          loader: singleCocktailLoader,
          element: <Cocktail />,
        },

        {
          path: "about",
          element: <About />,
          children: [
            {
              index: true,
              //If we give path index:true wom't work means by default it won't be show until you press on Company route
              path: "company",
              element: <p>Our Company</p>,
            }, // index:true  means by default it will display
            { path: "person", element: <p>John doe</p> },
          ],
        },
        {
          path: "newsletter",
          action: newsletterAction,
          element: <NewsLetter />,
          errorElement: <SinglePageError />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
