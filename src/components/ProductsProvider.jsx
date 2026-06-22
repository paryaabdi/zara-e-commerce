import React from "react";
import { createContext } from "react";
import {products} from '../assets/assets.js'

const UseproductsContext = createContext()

function ProductsProvider ({children}){
    return(
        <UseproductsContext.Provider value={{products}}>
            {children}
        </UseproductsContext.Provider>
    )
}
export default ProductsProvider
export {UseproductsContext}
