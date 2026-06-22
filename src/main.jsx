
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import {BrowserRouter} from 'react-router-dom'
import ProductsProvider from "./components/ProductsProvider.jsx";
import SearchBoxProvider from "./components/SearchBoxContext.jsx";
import CartContextProvider from "./components/CartContextProvider.jsx";
import AddNewItemProvider from "./components/AddNewItemProvider.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ProductsProvider>
      <SearchBoxProvider>
        <CartContextProvider>
          <AddNewItemProvider>
            <App />
          </AddNewItemProvider>
        </CartContextProvider>
      </SearchBoxProvider>
    </ProductsProvider>
  </BrowserRouter>
);
