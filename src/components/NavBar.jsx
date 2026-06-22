import React, { useContext, useEffect, useState } from 'react'
import {Link} from 'react-router-dom'
import searchIcon from '../assets/images/search.png'
import personIcon from '../assets/images/person.png'
import cartIcon from '../assets/images/cart.png'
import './NavBar.css'
import { UseSearchBoxContext } from '../components/SearchBoxContext'
import { UseCartContext } from './CartContextProvider'
import menuIcon from '../assets/images/menu.png'
import searchImage from '../assets/images/iconSearch.png'




function NavBar() {

  const {setShowSearchBox} = useContext(UseSearchBoxContext)
  const {cart} = useContext(UseCartContext)
  const [itemsCount, setItemsCount] = useState()
  const [shortMenu, setShortMenu] = useState(true)

  const handleOpenSearchBox = (()=>{
    setShowSearchBox(prv => !prv)
  })
  
  

  useEffect(()=>{
    setItemsCount(cart.length)
  },[cart])


  const handleShortMenu =  (()=>{
    setShortMenu(prv => !prv)
  }) 


  return (
    <div>
      <div className='container-menu'>
        <h1 className='titel'>ZARA</h1>
        <div className='wrapper-menu'>
          <nav className='menu'>
          <Link className='menu-item' to={'/'}>HOME</Link>
          <Link className='menu-item' to={'/collection'}>COLLECTION</Link>
          <Link className='menu-item' to={'/about'}>ABOUT</Link>
          <Link className='menu-item' to={'/contact'}>CONTACT</Link>
          </nav>
          
        </div>

        <div className='menu-icons'>
          <Link to={'/collection'} onClick={handleOpenSearchBox}><img className='icon search-icon' src={searchIcon} alt='search-image'/></Link>
          <Link to={'/login'}><img className='icon' src={personIcon} alt='person-image'/></Link>
          <Link to={'/UserCart'} className='wrapperCartIcon'><img className='icon cart-icon' src={cartIcon} alt='cart-image'/><span>{itemsCount}</span></Link>
        </div>

      </div>

      {!shortMenu && (
        <img src={menuIcon} alt="image"   style={{margin:'28px',width:'48px',height:'40px'}} onClick={handleShortMenu}   className='menuIcon' />
      )}

      {shortMenu && (
        <div className='container-shortMenu'>
          <img src={menuIcon} alt="image"  className='menuIcon' onClick={handleShortMenu}/>
          <nav className='menu'>
            <Link className='menu-item' to={'/'}>HOME</Link>
            <Link className='menu-item' to={'/collection'}>COLLECTION</Link>
            <Link className='menu-item' to={'/about'}>ABOUT</Link>
            <Link className='menu-item' to={'/contact'}>CONTACT</Link>
          </nav>
          
          <div className='menu-icons'>
          <Link to={'/collection'} onClick={handleOpenSearchBox}><img className='icon search-icon' src={searchImage} alt='search-image'/></Link>
          <Link to={'/login'}><img className='icon' src={personIcon} alt='person-image'/></Link>
          <Link to={'/UserCart'} className='wrapperCartIcon'><img className='icon cart-icon' src={cartIcon} alt='cart-image'/><span>{itemsCount}</span></Link>
        </div>
        </div>

      )}

    </div>
  )
}




export default NavBar