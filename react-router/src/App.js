import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Header from "./Components/Header/Header";
import Products from "./Components/Products/Products";
import SinglePage from "./Components/SinglePage/SinglePage";
import Login from "./Components/Login/Login";
import Dashboard from "./Components/Dashboard/Dashboard";
import Navbar from "./Components/Navbar/Navbar";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import PageNotFound from "./Components/PageNotFound/PageNotFound";

function App() {
  const [user, setUser] = useState(null);
  return (
    // 1
    // <BrowserRouter>
    //   <Routes>
    //     <Route path="/" element={<div> HomePage</div>} />
    //     <Route path="/testing" element={<div>TestionPage</div>} />
    //   </Routes>
    // </BrowserRouter>

    //2 Routes
    // <BrowserRouter>
    //   <Header />
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     &nbsp; &nbsp;
    //     <Route path="/about" element={<About />} />
    //     <Route path="/products" element={<Products />} />
    //     <Route path="/*" element={<PageNotFound />} />
    //     <Route path="/products/:productId" element={<SinglePage />} />
    //   </Routes>
    // </BrowserRouter>

    // // 3 Routes with nav
    // <BrowserRouter>
    //   {/* <Header /> */}
    //   {/* or */}

    //   {/* here we can use <Header/> or <nav></nav> or <center></center> our choice */}

    //   <nav>
    //     {/* or */}
    //     {/* <center> */}
    //     <Link to="/">Home</Link> &nbsp; &nbsp;
    //     <Link to="/about">About</Link> &nbsp; &nbsp;
    //     <Link to="/contact">Contact</Link> &nbsp; &nbsp;
    //     <Link to="/products">Products</Link>
    //     {/* </center> */}
    //     {/* or */}
    //   </nav>

    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     &nbsp; &nbsp;
    //     <Route path="/contact" element={<Contact />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/products" element={<Products />} />
    //     <Route path="/*" element={<PageNotFound />} />
    //   </Routes>
    // </BrowserRouter>

    // 4 Nested Routes
    // <BrowserRouter>
    //   <center>
    //     <Link to="/">Home</Link> &nbsp; &nbsp;
    //     <Link to="/about">About</Link> &nbsp; &nbsp;
    //     <Link to="/contact">Contact</Link>
    //   </center>
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     &nbsp; &nbsp;
    //     <Route path="/contact" element={<Contact />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/*" element={<PageNotFound />} />
    //     {/* Nested Routes */}
    //     {/* if search /dashboard it will navigate to dashboard page if search
    //     /dashboard/stars it will navigate to stars page */}
    //     <Route>
    //       <Route path="dashboard" element={<div>Dashboard</div>}>
    //         <Route path="stars" element={<div>Stars</div>} />
    //       </Route>
    //     </Route>
    //   </Routes>
    // </BrowserRouter>

    // 6 ProtectedRoute
    <BrowserRouter>
      {/* <Header /> */}
      {/* Header just link purpose used Header component
      it wont shows the route active (className)
      you can check by elements (beside to console)
      */}
      <Navbar />
      {/* Navbar use for Routing component active in active status
      it will shows the route active(className)
      you can check by elements (beside to console)
      */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/about"
          element={
            <ProtectedRoute user={user}>
              <About user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/Products"
          element={
            <ProtectedRoute user={user}>
              <Products user={user} />
            </ProtectedRoute>
          }
        />
        <Route path="/products/:productId" element={<SinglePage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <Dashboard user={user} />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <Dashboard user={user} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
