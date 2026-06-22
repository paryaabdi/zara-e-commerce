import React from 'react'
import {Routes, Route} from 'react-router-dom'
import HOME from './pages/HOME'
import CONTACT from './pages/CONTACT'
import ABOUT from './pages/ABOUT'
import ADMINPANEL from './pages/ADMINPANEL'
import LOGIN from './pages/LOGIN'
import COLLECTION from './pages/COLLECTION'
import NavBar from './components/NavBar'
import SignUp from './pages/SignUp'
import ProductDetails from './pages/ProductDetails'
import UserCart from './pages/UserCart'
import AdminPanelLogin from './pages/AdminPanelLogin'

function App() {
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route path="/" element={<HOME/>}/>
        <Route path="/about" element={<ABOUT/>}/>
        <Route path="/contact" element={<CONTACT/>}/>
        <Route path="/login" element={<LOGIN/>}/>
        <Route path="/collection" element={<COLLECTION/>}/>
        <Route path="/adminpanel" element={<ADMINPANEL/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path='/productdetails/:id' element={<ProductDetails/>}/>
        <Route path='/userCart' element={<UserCart/>}/>
        <Route path='/adminpanellogin' element={<AdminPanelLogin/>}/>
      </Routes>
      
    </div>
  )
}


export default App
