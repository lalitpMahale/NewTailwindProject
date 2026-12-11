import React from 'react'

import BannerImage from '../assets/BannerImage.png'
import { GrSquare } from 'react-icons/gr'
import { IoFastFood } from 'react-icons/io5'
import { GiFoodTruck } from 'react-icons/gi'





const Banner = () => {
  return (
    <div className='min-h-[550px] flex-justify-center items-center py-12 sm:py-0'>
      {/* Banner */}

      <div className='container'>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 items-center'>
          {/* image section  */}
          <div data-aos="zoom-in">
            <img src={BannerImage} alt=''
            className='max-w-[400px] h-[350px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0.0.0.1)] object-cover'
            ></img>
          </div>
          
          {/* text section */}
          <div className='flex flex-col justify-center gap-6 sm:pt-0'>
            <h1 className='text-3xl sm:text-4xl font-bold'>Winter Sale upto 50% off</h1>
            <p className='text-sm text-gray-500 tracking-wide leading-5'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Pariatur consequatur aliquid quaerat deserunt odio nihil veritatis provident ab. Nobis quasi est nostrum tempore velit accusamus cumque distinctio beatae nihil nesciunt.</p>
            <div>
              <div data-aos="fade-up" className='flex items-center gap-4'>
                <GrSquare data-aos="fade-up"
                className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-blue-100'/>
                <p>Quality Products</p>
              </div>
              <div data-aos="fade-up" className='flex items-center gap-4'>
                <GiFoodTruck className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-orange-100'/>
                <p>Fast Delivery</p>
              </div>
               <div data-aos="fade-up" className='flex items-center gap-4'>
                <IoFastFood className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-orange-100'/>
                <p>Easy Payment Method</p>
              </div>
              
               <div data-aos="fade-up" className='flex items-center gap-4'>
                <IoFastFood className='text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-yellow-100'/>
                <p>Get Offers</p>
              </div>
              
              
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Banner
Banner