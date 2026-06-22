import React, { useContext, useState} from 'react'
import { useParams } from 'react-router-dom'
import { UseproductsContext } from '../components/ProductsProvider'
import './ProductDetails.css'
import { UseCartContext } from '../components/CartContextProvider'



function ProductDetails() {
  const products = useContext(UseproductsContext)
  const {cart , setCart} = useContext(UseCartContext)
  const {id} = useParams()
  let selectdProduct = [...products.products]
  selectdProduct = selectdProduct.filter((item)=> item.id === Number(id))
  const [size, setSize] = useState(['s','m','l','xl','xxl'])
  const [selectedSize, setSelectedSize] = useState('')
  const [isSelectedSize, setIsSelectedSize] = useState(false)
  
  
   const handleAddToCart = ((e)=>{

    if(window.location.href === 'productdetails/undefined'){
      window.location.href = '/'
      return;
    }

    if(selectedSize === ''){
      e.preventDefault()
      setIsSelectedSize(false)
      return;
    }

    if(selectedSize && id){
     

      const newProductForCart = {
        name:selectdProduct[0].name,
        image:selectdProduct[0].image,
        id:selectdProduct[0].id,
        price:selectdProduct[0].price,
        size:selectedSize,
        qty:1
       
        
      }

      
      

      setCart(prvCart=> [...prvCart, newProductForCart])

    }

  
   })
  
  


  
  return (
    <div>
      <div className='productDetails'>
        <img src={selectdProduct[0].image} alt="image" className='image-productDetails'/>
        <div className='productDetail'>
          <h3 className='productTitle'>{selectdProduct[0].name}</h3> 
          <h4 className='productPrice'>{selectdProduct[0].price}</h4>
          <p className='productText'>{selectdProduct[0].description}</p> 
          <h4>Select Size</h4>
          <ul>
            {size.map((item)=>{
            return <li key={item} onClick={()=>setSelectedSize(item)}  style={{border: selectedSize  && selectedSize === item? '1px solid red' : '1px solid black'}}>{item}</li> 
          })}
          </ul>
          {!isSelectedSize && (
            <p>please first select your size</p>
          )}
          <p style={{fontSize:'bold'}}>You can increase the quantity of the desired product in the shopping cart.</p>
          <button className='addToCart' onClick={handleAddToCart}>ADD TO CART</button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails