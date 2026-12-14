import React from 'react'

import { FaStar } from "react-icons/fa";

import WomenRed from '../assets/WomenRed.png';
import WomenBlue from '../assets/WomenBlue.png';
import WomenGoggles from '../assets/WomenGoggles.png';
import WomenTshirts from '../assets/WomenTshirts.png';
import Jacket from '../assets/Jacket.png';
import Kurtas from '../assets/Kurtas.png';
import Casuls from '../assets/Casuls.png';
import Sweateshirt from '../assets/Sweateshirt.png';


const ProductsData = [
    {
        id:1,
        img: WomenRed,
        title:"Women Ethinc",
        rating:4.0,
        color:"Red",

    },
    {
        id:2,
        img: WomenBlue,
        title:"Women Western",
        rating:4.5,
        color:"NavykBlue",

    },
    {
        id:3,
        img: WomenGoggles,
        title:"Women Goggles",
        rating:4.5,
        color:"Brown",

    },
    {
        id:4,
        img: WomenTshirts,
        title:"Women T-Shirts",
        rating:5.0,
        color:"Brown",

    },
      {
        id:5,
        img: Jacket,
        title:"Men Sporty Jacket",
        rating:4.0,
        color:"Red",

    },
    {
        id:6,
        img: Casuls,
        title:"Men Casuals",
        rating:5.0,
        color:"White",

    },
    {
        id:7,
        img: Kurtas,
        title:"Kurtas",
        rating:4.5,
        color:"Red",

    },
    {
        id:8,
        img: Sweateshirt,
        title:"Sweateshirt ",
        rating:5.0,
        color:"White",

    },



]




function Products() {
  return (
    <div className="mt-14 mb-12">


        <div className="container">
 {/* Heder Section  */}
<div className="text-center   mb-10  max-w-[600px] mx-auto">

    <p className="text-sm text-primary">Top Selling Products for you </p>
    <h1 className="text-3xl font-bold">Products</h1>
    <p className="text-xs text-gray-400">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit ipsum sequi sed itaque et aspernatur incidunt. </p>
</div>
        </div>
     
      {/* Body section  */}

    <div className="w-[80%] m-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 place-item-center gap-4 ">
            {/* Card section */}
            {
                ProductsData.map((item)=>(
                    <div key={item.id}
                     data-aos="fade-up"
                     data-aos-delay={item.aosDelay}
                     
                    >
                        <img src={item.img}
                        className="h-[260px]  w-[340px] boject-cover rounded-md"></img>

                        <div >
                            <h1 className="font-semibold">{item.title}</h1>
                            <p className="text-sm text-gray-400">{item.color}</p>
                            <div className="flex items-center gap-1">
                                <FaStar className="text-yellow-400"/>
                                <span>{item.rating}</span>
                            </div>
                            </div>
                    </div>
                ))
            }

        </div>
        {/* view all product button  */}
        <div className='flex justify-center'>
            <button className='text-center mt-10 cursor-pointer bg-primary text-white px-10 py-1 rounded-md'>View all Button</button>
        </div>
    </div>

    </div>
  )
}

export default Products












