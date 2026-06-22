import React, { useContext } from 'react'
import { UseproductsContext } from './ProductsProvider'
import ProductItem from './ProductItem'
import './LatestCollection.css'




function LatestCollection() {
    const product = useContext(UseproductsContext)

    const newCollection = product.products.slice(0,9)

    
  return (
    <div className='wrapper-newCollection'>
      <h3 className='title-newCollection'>____NEW COLLECTION</h3>
      <div className='container-latestCollection'>
        {newCollection.map((product)=>{
            return <ProductItem key={product.id} image={product.image} index={product.id} name={product.name} price={product.price}/> 
        })}
    </div>
    </div>
  )
}

export default LatestCollection