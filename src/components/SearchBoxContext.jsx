import React from "react";

import { createContext } from "react";
import { useState } from "react";

const UseSearchBoxContext = createContext()


function SearchBoxProvider ({children}){
    const [showSearchBox, setShowSearchBox] = useState(false)

    return(
        <UseSearchBoxContext.Provider value={{showSearchBox, setShowSearchBox}}>
            {children}
        </UseSearchBoxContext.Provider>
    )
} 
export {UseSearchBoxContext}
export default SearchBoxProvider