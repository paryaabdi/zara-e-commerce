import React from 'react'
import customerIcon from '../assets/images/customer.png'
import zaraIcon from '../assets/images/zaraIcon.jpg'
import './Footer.css'

function Footer() {
  return (
    <div >
        <div className='container-footer'>
            <p className='information-zara'>ZARA is a Spanish fashion brand known for its modern, trendy, and affordable clothing. It was founded in 1975 by Amancio Ortega and has become one of the world’s largest fashion retailers. ZARA is famous for its fast-fashion model, bringing new styles to stores very quickly. The brand focuses on clean designs, high quality, and minimal aesthetics.</p>
            <img src={zaraIcon} alt="image" className='zaraIcon' />
            <div className='container-contact'>     
                <div>
                  <h4>GET IN TOUCH</h4>
                    <p><a href="mailto:paryaabdi.me@gmail.com">Email</a></p>
                    <p><a href="instagram://user?username=itsparyaabdi">Instagram</a></p>
                    <p className='wrapper-customer'><img src={customerIcon} alt="image" className='customerIcon' />we provide 24/7 customer support</p>
                </div>
            </div>
        </div>
        <p className='copyRightText'>© 2025 YourBrand. Fashion Store. All rights reserved.</p>
    </div>
  )
}

export default Footer