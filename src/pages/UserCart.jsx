import React, { useContext, useState } from 'react'
import './UserCart.css'
import { UseCartContext } from '../components/CartContextProvider'
import Footer from '../components/Footer'


function UserCart() {
    
    const {cart, setCart} = useContext(UseCartContext)
    const [isPlaceOrde, setIsPlaceOrde] = useState(false)

    const handleDeleteProduct = ((size)=>{
        const filterDeleteProducts = cart.filter((item)=> item.size !== size)
        setCart(filterDeleteProducts)
        
    })


    const handleChangeCount = ((id,e)=> {
        const value = Number(e.target.value)
        setCart((prv)=> prv.map((item)=>{
           return item.id === id ? {...item, qty:value} : item
        }))  
        
    })

   
    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    ).toFixed(2)


    const handlePlaceOrder = (()=>{
        setIsPlaceOrde(true)
        setTimeout(() => {
            setIsPlaceOrde(false)
        },4000);
    })

  return (
    <div className="cart-wrapper">
        <div className="container-cart">
            {cart && (
            cart.map((item) => {
                return (
                <div className="cart-item" key={item.id}>
                    <img
                    src={item.image}
                    alt="image"
                    className="cart-item-image"
                    />

                    <div className="cart-item-info">
                    <h4 className="cart-item-title">{item.name}</h4>

                    <div className="cart-item-details">
                        <p className="cart-item-price">{(Number(item.price) * Number(item.qty))}$</p>
                        <p className="cart-item-size">{item.size}</p>

                        <input
                        type="number"
                        className="cart-item-quantity"
                        min='1'
                        value={item.qty}
                        onChange={(e)=>handleChangeCount(item.id, e)}
                        
                        />

                        <button className="cart-item-delete" onClick={()=>handleDeleteProduct(item.size)}>
                        delete
                        </button>
                    </div>
                    </div>
                </div>
                )
            })
            )}
        </div>  

    <div className='container-total'>
        <div><h3>TOTAL: {totalPrice}$ </h3></div>
        <div className='placeOrderContainer'>
            <p className='title-totalPrice'>DELIVERY INFORMATION</p>
            <form action="#">
                <input  className='userInfo' type="text" placeholder='name' required/>
                <input  className='userInfo' type="text" placeholder='last name' required/>
                <input  className='userInfo' type="email" placeholder='email' required/>
                <input  className='userInfo' type="text" placeholder='phone' required/>
                <input  className='userInfo' type="text" placeholder='country' required/>
                <input  className='userInfo' type="text" placeholder='city' required/>
                <input  className='userInfo' type="text" placeholder='street' required/>
            </form>
            <button className='placeOrderButton' onClick={handlePlaceOrder}>place order</button>
            {isPlaceOrde && (
                <p>Your order has been successfully placed✅</p>
            )}
        </div>
    </div> 
    <Footer/>
</div>
  )
}

export default UserCart