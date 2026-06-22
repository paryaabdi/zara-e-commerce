import React, { createContext, useEffect, useState } from 'react'

const UseCartContext = createContext()

function CartContextProvider({ children }) {

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('userCart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  useEffect(() => {
    localStorage.setItem('userCart', JSON.stringify(cart))
  }, [cart])

  return (
    <UseCartContext.Provider value={{ cart, setCart }}>
      {children}
    </UseCartContext.Provider>
  )
}

export { UseCartContext }
export default CartContextProvider
