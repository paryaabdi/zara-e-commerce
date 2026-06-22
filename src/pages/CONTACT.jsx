import React from 'react'
import img1 from '../assets/images/fashon1.jpg'
import './Contact.css'
import Footer from '../components/Footer'




function CONTACT() {
  return (
    <div>
      <div className='wrapperContact'>
        
          <div className='container-contact'>
            <img src={img1} alt="image" className='image-contact' />
            
            <div className='contact-info'>
              <h3 className='title-contact'>____CONTACT US</h3>
              <p><a href="mailto:paryaabdi.me@gmail.com">Email</a></p>
              <p>Address: 54709 Willms Station Suite 350, Washington, USA</p>
              <p><a href="https://instagram.com/itsparyaabdi">Instagram</a></p>
              <p><a href="tel:+1415550132">Tel: (415) 555-0132</a></p>
            </div>
        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default CONTACT