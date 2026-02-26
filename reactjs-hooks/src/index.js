import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// import Message from "./Components/UseContext/UseContext1/Message";
import reportWebVitals from "./reportWebVitals";
// import GrandChild from "./Components/UseContext/UseContext1/GrandChild";
// import SubChild from "./Components/UseContext/UseContext1/SubChild";
// import PropDrilling from "./Components/UseContext/PropDrilling";
// import AppProvider from "./Components/UseContext/UseContext1/Context";
// import AppProvider from "./Components/UseReducer/Cart-UseReducer/Context";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* //Composition Method  line 14 to 24*/}
    {/* <AppProvider>
      <Message />
      <GrandChild />
      <SubChild />
    </AppProvider> */}
    {/* or */}
    {/* <AppProvider>
      <App />
      direct ga <App/> rasthee ap.js file lo   <Message /><GrandChild /><SubChild /> ivanni rayali 
    </AppProvider> */}

    {/* 2.  <AppProvider>
      <App />
    </AppProvider> */}

    {/* 3.  */}
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
