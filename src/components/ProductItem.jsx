import React from 'react'
import './ProductItem.css'
import { Link } from 'react-router-dom'


function ProductItem({index,image,name,price}){
  return (
    <div>
      
        <Link to={`/productdetails/${index}`}>
          <div key={index} className='productItem'>
            <img src={image} alt="image" className='productImage'/>
            <div className='productInfo'>
              <p>id:{index}</p>
              <p>{name}</p>
              <p>{price}$</p>
              <button className='moreDetails'><Link to={`/productdetails/${index}`}>more details</Link></button>
            </div>
        </div>
        </Link>
        
    </div>
  )
}

export default ProductItem