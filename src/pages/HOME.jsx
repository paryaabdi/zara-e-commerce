import React from 'react'
import Title from '../components/Title'
import LatestCollection from '../components/LatestCollection'
import BestSellers from '../components/BestSellers'
import Footer from '../components/Footer'



function HOME() {
  return (
    <div>
        <Title/>
         <LatestCollection/>
         <BestSellers/>
         <Footer/>
    </div>
  )
}

export default HOME