import React, {useEffect, useState } from 'react'
import { createContext } from 'react'


const UseAddNewItemContext = createContext()




function AddNewItemProvider({children}) {

  const [newItem, setNewItem] = useState(()=>{
    const saved = localStorage.getItem('newProducts')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(()=>{
    setTimeout(() => {
      localStorage.setItem('newProducts', JSON.stringify(newItem))
    },0);
  },[newItem])

  return (
    <UseAddNewItemContext.Provider value={{newItem, setNewItem}}>
      {children}
    </UseAddNewItemContext.Provider>
  )
}

export default AddNewItemProvider
export {UseAddNewItemContext}