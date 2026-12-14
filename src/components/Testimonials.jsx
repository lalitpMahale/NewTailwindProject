// import { Settings } from 'lucide-react';
import React from 'react'
// import { SlSettings } from 'react-icons/sl';
// import Slider from 'react-slick';
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";


const testimonialsData = [
    {
        id: 1,
        name: "Vibhav Suryavanshi",
        text:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit ipsum sequi sed itaque et aspernatur incidunt",
        img:"https://picsum.photos/101/101",
    },
    {
        id: 2,
        name: "Satya Nodella",
        text:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit ipsum sequi sed itaque et aspernatur incidunt",
        img:"https://picsum.photos/102/102",
    },
    {
        id: 3,
        name: "Virat kolhi",
        text:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit ipsum sequi sed itaque et aspernatur incidunt",
        img:"https://picsum.photos/103/103",
    },
    {
        id: 4,
        name: "MS Dhoni",
        text:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit ipsum sequi sed itaque et aspernatur incidunt",
        img:"https://picsum.photos/104/104",
    },
    {
        id: 5,
        name: "Sanchin Tendulkar",
        text:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit ipsum sequi sed itaque et aspernatur incidunt",
        img:"https://picsum.photos/101/101",
    },

]

const Testimonials = () => {

    var settings = {
        dots : true,
        arrows: false,
        infinite: true,
        speed: 500,

        slidesToScroll: 1,
        autoplaySpeed: 2000,
        cssEase :"linear",
        pauseOnHover:true,
        pauseOnFocus :true,
        responsive: [
            {
                breakpoint : 10000,
                settings:{
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    Infinite: true,

                },
               
            },
             {
                    breakpoint: 1024,
                    settings:{
                        slidesToShow : 2,
                   slidesToScroll: 1,
                   initaialSlide: 2,     
                    }

                },
                {
                    breakpoint: 640,
                    settings: {
                        slidesToShow: 1,
                        slidesToScrol: 1, 
                    }
                }
        ] 
    }
  return (
    <div className='py-10 mb-10'>
      <div className='container'>
        {/* header section */}
        <div className="text-center   mb-10  max-w-[600px] mx-auto">

    <p className="text-sm text-primary">What our customers are saying </p>
    <h1 className="text-3xl font-bold">Testomonials</h1>
    <p className="text-xs text-gray-400">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit ipsum sequi sed itaque et aspernatur incidunt. </p>
</div>
        </div>
   
    <div data-aos='zoom-in' className='overflow-hidden w-full py-10'>

         <div className='flex w-[auto] animate-scroll hover:[animation-play-state:paused] gap-5 '>
        {/* testomonial cards */}
        
        {/* <Slider {...settings}> */}
            {
        testimonialsData.map((item) =>(
                    <div key={item.id}
                        className='min-w-[250px] h-[300px] p-5 snap-start  bg-white    shadow-lg py-8 px-6 gap-2 rounded-xl'
                    >
                        <div  className=''>
                            <div className='flex justify-center'>
                                <img src={item.img } alt=''
                                className='rounded-full w-20 h-20'/>
                            </div>
                            <div className='flex flex-col items-center  gap-4'>
                                <p className='text-xs text-gray-500'>{item.text}
                                    </p>
                                    <h1 className='text-xl font-bold text-black/80'>{item.name}</h1>
                                    </div>        
                        </div>
                    </div>
                ))
                }
        {/* </Slider> */}
     </div>
    </div>
    


      </div>
    
  )
}

export default Testimonials
