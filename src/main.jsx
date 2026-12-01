import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom"
import { CartProvider } from "./Context/CartContext"
import { ScrollToTop } from "./Components/ScrollToTop.jsx"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
    <CartProvider>
      <ScrollToTop />
      <App />
    </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);