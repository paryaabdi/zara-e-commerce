import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper';



import 'swiper/css';
import 'swiper/css/pagination';
import './Title.css';

import img1 from '../assets/images/fashon2.jpg';
import img6 from '../assets/images/fashon6.jpg';
import img8 from '../assets/images/fashon8.jpg';
import img9 from '../assets/images/fashon9.jpg';
import img10 from '../assets/images/fashon10.jpg';
import img11 from '../assets/images/fashon11.jpg';




function Title() {
  const images = [img1, img6, img8, img9, img10, img11];

  return (
    <div className='title-part'>
      <div className='container-title'>
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          spaceBetween={20}
          slidesPerView={1}
        >
          {images.map((item, i) => (
            <SwiperSlide key={i} className='container-title'>
              <img src={item} alt={`slide-${i}`} className='title-image' />
              <div className='wrapper-title'>
                <h2 className='title'>____ZARA</h2>
                <h3 className='title'>SHOP NOW</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default Title;
