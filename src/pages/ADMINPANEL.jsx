import React, { useState } from 'react'
import zaraIcon from '../assets/images/zaraIcon.jpg'
import { Link } from 'react-router-dom'
import addItem from '../assets/images/addItem.jpg'
import './AdminPanel.css'
import { useContext } from 'react'
import { UseAddNewItemContext } from '../components/AddNewItemProvider'
import { products } from '../assets/assets'



function ADMINPANEL() {
  const [image,setImage] = useState(null)
  const [productName, setProductName] = useState('')
  const [description, setDescription] = useState('')
  const [size, setSize] = useState(['s','m','l','xxl','xl'])
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')

  const {newItem, setNewItem} = useContext(UseAddNewItemContext)


  const handleAddItem = (()=>{
    const AddNewProduct = {
      id:products.length + 1,
      name:productName,
      image:URL.createObjectURL(image),
      description:description,
      size: size ,
      price: Number(price),
      category:category

    }

    setNewItem(prv => [...prv, AddNewProduct])
    console.log(newItem)

  })


  

  return (
    <div className='containerAdminPanel' >
      <div className='sideBar-adminPanel'>
        <img src={zaraIcon} alt="image" className='icon-zara-adminPanel' />
        <div className='containerAddItem' onClick={handleAddItem}><img src={addItem} alt="image" className='iconAdditem' /><span style={{fontSize:'22px'}}>Add Item</span></div>
        <Link to={'/AdminPanelLogin'}><button className='logOutButton'>Logout</button></Link>
      </div>
      <div className='containerAdminPanel-info'>
        <h3>Upload Image</h3>
        <input  className='inputAdminPanel' type="file" accept='image/*' onChange={(e)=>setImage(e.target.files[0])}/>
        <h3>Product Name</h3>
        <input className='inputAdminPanel' type="text" placeholder='Product Name' onChange={(e)=>setProductName(e.target.value)}/>
        <h3>Product description</h3>
        <input  className='inputAdminPanel'type="text" placeholder='Write Content Here' onChange={(e)=>setDescription(e.target.value)}/>

        <div className='wrapperCategory-Size'>
          <div className='wrapperCategory'>
            <h3>Product category</h3>
            <select onChange={(e)=>setCategory(e.target.value)} className='selectFilter'>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
          </select>
          </div>

          <div className='wrapperSelectSize'>
            <h3>Product Price</h3>
            <input type="number" className='inputPrice' placeholder='number' min='1' onChange={(e)=>setPrice(e.target.value)}/>
          </div>

        </div>

        <div className='wrapper-size'>
          <h3>product size</h3>
          {size.map((item)=>{
            return <div key={item} onChange={()=>setSize(item)}>
              <span className='sizeItem-AdminPanel'>{item}</span>
            </div>
          })}
        </div>

        <button onClick={handleAddItem} className='AddItem'>Add</button>
      </div>
    </div>
  )
}

export default ADMINPANEL