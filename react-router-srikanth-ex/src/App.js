//5 Nested Routes srikanth racharla
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { Link } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
// import About from "./Components/About/About"; (direct import chesam About ni)
import Home from "./Components/Home/Home";
import Login from "./Components/Login/Login";
import Logout from "./Components/Logout/Logout";
import NewProjects from "./Components/NewProjects/NewProjects";
import SuccessPage from "./Components/SuccessPage/SuccessPage";
import Contact from "./Components/Contact/Contact";
import Projects from "./Components/Projects/Projects";
import Users from "./Components/Users/Users";
import UserDetails from "./Components/UserDetails/UserDetails";
import UsersData from "./Components/UsersData/UsersData";
import FeaturedProjects from "./Components/FeaturedProjects/FeaturedProjects";
import PageNotFound from "./Components/PageNotFound/PageNotFound";
import { AuthProvider } from "./Components/Authentication/Auth";
import PrivateRoutes from "./Components/PrivateRoutes/PrivateRoutes";
// import { AuthProvider } from "./Components/Authentication/Auth";
const LazyAbout = React.lazy(() => import("./Components/About/About"));
// About component ni dynamic ga import chesukunna for lazyloading instead of direct loading
function App() {
  // const [user, setUser] = useState(null);
  return (
    //5 Nested Routes srikanth racharla
    // <AuthProvider> you can use AuthProvider in index.js it is best practice
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Adding lazyloading for about component to improve performance of application and reducing the loading time. */}
        {/* ekkadaithe content unneccessary ga load avthadooo akkada lazyloading use chesukovcchu */}
        <Route
          path="/about"
          element={
            <React.Suspense fallback="Loading...">
              <LazyAbout />
            </React.Suspense>
          }
        />
        {/* <Route path="/about" element={<About />} /> */}
        <Route
          path="/contact"
          element={
            <PrivateRoutes>
              <Contact />
            </PrivateRoutes>
          }
        />
        <Route path="/success" element={<SuccessPage />} />
        <Route
          path="/projects"
          element={
            <PrivateRoutes>
              <Projects />
            </PrivateRoutes>
          }
        >
          {/* if you give index for specific component that component is displays as default when you click on projects route
       but url lo only projects okate kanipisthadi again newProjects link  click chesthe appudu browser url lo  projects/featured
       ani kanipisthundi.*/}
          <Route index element={<NewProjects />} />
          {/* Nested Routes */}
          <Route path="featured" element={<FeaturedProjects />} />
          <Route path="new" element={<NewProjects />} />
        </Route>
        <Route
          path="/users"
          element={
            <PrivateRoutes>
              <Users />
            </PrivateRoutes>
          }
        />
        <Route path="/users/:userId" element={<UserDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
    // </AuthProvider>
  );
}
export default App;

//1 //Fragment Example
// import React from "react";
// const App = () => {
//   return (
//     // In Element you can see two dives like (<div><div></div></div>) sceniro use fragements instead of div
//     // <div>
//     //   <p>App Component</p>
//     // </div>
//     // if you use <React.Fragment></React.Fragemt> you can see only one div (<div></div>) in the element (beside console).
//     // <React.Fragment></React.Fragment> or <></> both are same you can use both

//     <React.Fragment>
//       <p>App Component</p>
//     </React.Fragment>
//   );
// };
// export default App;

//2 Fragment ex with table
// import Table from "./Components/FragmentEx/Table";

// const App = () => {
//   return (
//     <div>
//       <Table />
//     </div>
//   );
// };
// export default App;
