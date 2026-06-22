import React from 'react'
import img1 from '../assets/images/fashon3.jpg'
import './About.css'
import Footer from '../components/Footer'
function ABOUT() {
  return (
    <div>
      <div className='container-AboutUs'>
        <img src={img1} alt="image" className='image-AboutUs' />
        <div>
          <h3 className='title-AboutUs'>____ABOUT US</h3>
          <div className='text-AboutUs'>Zara is a global fashion brand known for its modern designs, high-quality fabrics, and exceptional attention to detail. Founded in Spain, Zara continues to lead the fashion industry with fast-fashion collections inspired by the latest international trends.
            In our store, we are committed to offering Zara products with **excellent quality**, **carefully selected materials**, and **beautiful craftsmanship**. Every item is chosen to ensure comfort, elegance, and long-lasting wear.
            We provide **fast and reliable shipping**, so your order arrives as quickly as possible. Your satisfaction is our priority, and we proudly offer a **full return guarantee**—if you don’t love your purchase, you can easily return it, no questions asked.
            Our goal is to create a smooth and enjoyable shopping experience with stylish pieces that fit every lifestyle.
          </div>
        </div>        
      </div>
      <Footer/>
    </div>
  )
}

export default ABOUT