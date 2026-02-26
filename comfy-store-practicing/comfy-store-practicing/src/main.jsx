import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import {ToastContainer} from "react-toastify"
import store from "./Features/store.jsx"
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ToastContainer position="top-center" autoClose={1000}/>
    <App />
    </Provider>
  </StrictMode>,
)
