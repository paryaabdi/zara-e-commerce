import React, { useContext, useEffect, useState } from 'react'
import { UseproductsContext } from '../components/ProductsProvider'
import ProductItem from '../components/ProductItem'
import './Collection.css'
import Footer from '../components/Footer'
import { UseSearchBoxContext } from '../components/SearchBoxContext'
import searchImage from '../assets/images/search.png'
import closeIcon from '../assets/images/closeIcon.png'
import { UseAddNewItemContext } from '../components/AddNewItemProvider'





function COLLECTION() {
  const products = useContext(UseproductsContext)
  const [category, setCategory] = useState([])
  const [filterProducts, setFilterProducts] = useState([])
  const [sort, setSort] = useState('select')
  const {showSearchBox, setShowSearchBox} = useContext(UseSearchBoxContext)
  const [userInput, setUserInput] = useState('')
  const {newItem} = useContext(UseAddNewItemContext)



  const toggleCategory = ((e)=>{
    if(category.includes(e.target.value)){
      setCategory(prv => prv.filter((item)=> item !== e.target.value))
    }else {
      setCategory([...category,e.target.value])
    }
  })

  useEffect(()=>{
    setTimeout(()=>{
      if(products.products){
        setFilterProducts([...(products.products || [])])
      }
    },0)
  },[])

  

  const applyFilter = (()=>{ 
    let filterProducts = [...(products.products || [])]
    if(category.length > 0){
      filterProducts = filterProducts.filter((item)=> category.includes(item.category))
      setFilterProducts(filterProducts)
    }else {
      setFilterProducts(products.products)
    }

    if(sort === 'low'){
      filterProducts = filterProducts.sort((a,b)=> a.price - b.price)
    }else if (sort === 'high'){
      filterProducts = filterProducts.sort((a,b)=> b.price - a.price)
    }
  })


  const togglePrice = ((e)=>{
    const value = e.target.value
    setSort(value)
  })

  useEffect(()=>{
    setTimeout(() => {
      applyFilter()
    },0);
  },[category,sort])


  const handleSearchBox = (()=>{
    let filterProducts = [...products.products]
    if(userInput){
    filterProducts = filterProducts.filter((item)=> item.name.toLowerCase().includes(userInput.toLowerCase()))
      setFilterProducts(filterProducts)
    }else {
      setFilterProducts([])
    }

  })


  const handleUserInput = ((e)=>{
    setUserInput(e.target.value)
  })


  const handleCloseSearchBox = (()=>{
    setShowSearchBox(false)
  })



  return (
    <div>
      {showSearchBox && (
        <div className='container-searchBox'>
          <div className='wrapper-search'>
            <input type="text" placeholder='search' className='input-search' onChange={handleUserInput} />
            <img src={searchImage} alt="image" className='searchImage' onClick={handleSearchBox}/>
          </div>
          <img src={closeIcon} alt="image" className='closeIcon' onClick={handleCloseSearchBox}/>

        </div>
      )}

      <h3 className='title-collection'>____ALL COLLECTONS</h3>
      
      <div className='container-collection'>
      
        <div className='sideBar-collection'>
          <div className='container-category'>
            <h3>FILTER</h3>
            <h4>CATEGORIES</h4>
            <div className='category'><input className='category-input' type='checkbox' value={'Men'} onChange={toggleCategory}/><span>Men</span></div>
            <div className='category'><input className='category-input' type='checkbox' value={'Women'} onChange={toggleCategory}/><span>Woman</span></div>
          </div>

          <div className='AllCollection'>
              <div className='container-select'>
                {category.length > 0 && (
                  <select onChange={togglePrice} className='select'>
                  <option value="select">sort by : Relavent</option>
                  <option value="low">sort by: low to high</option>
                  <option value="high">sort by: high to low</option>
                </select>
                )}
              </div>
          </div>
        </div>

        
         <div className='products'> 
              {filterProducts.map((item)=>{
                return <ProductItem key={item.id} index={item.id} image={item.image}  name={item.name} price={item.price}/>
              })}
              
              {newItem && (
              newItem.map((item)=>{
              return <ProductItem key={item.id} index={item.id} image={item.image} name={item.name} price={item.price}/>
              
              })
              )}
        </div>

        
      </div>
      
     
      <Footer/>
    </div>
  )
}

export default COLLECTION
