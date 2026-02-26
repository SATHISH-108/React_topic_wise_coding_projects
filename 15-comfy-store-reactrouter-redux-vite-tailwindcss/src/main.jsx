// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { Provider } from "react-redux";
import store from "./features/store.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
// {store} because it is not export default it is just export
// store => because it is a component and exported default
createRoot(document.getElementById("root")).render(
  // 1.// <StrictMode>
  //   <App />
  // </StrictMode>

  // 2. <App/>

  // 3.
  //here we should write store(smallLetter) and value will be start's with small letter(store)
  <Provider store={store}>
     <ToastContainer position="top-center" autoClose={1000}/>
    <App />
  </Provider>
);
