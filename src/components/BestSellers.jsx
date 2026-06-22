import React, { useContext} from 'react'
import { UseproductsContext } from './ProductsProvider'
import ProductItem from './ProductItem'

import './BestSellers.css'


function BestSellers(){
    const products = useContext(UseproductsContext)
    const bestSellers = products.products.slice(14,19)

  return (
    <div className='wrapper-bestSallers'>
        <h3 className='title-bestSellers'>____BEST SELLERS</h3>
        <div className='container-bestSellers'>
            {bestSellers.map((product)=>{
                return <ProductItem key={product.id} image={product.image} index={product.id} name={product.name} price={product.price}/>
            })}
        </div>
    </div>
  )
}

export default BestSellers