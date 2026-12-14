import React from 'react'
import footerLogo from '../assets/Logo.png'
import Banner from '../assets/OrangeWaves.png';
import { FaInstagram ,FaFacebook, FaMobile} from 'react-icons/fa';
import { FaLinkedin, FaLocationArrow, FaMobileScreen } from 'react-icons/fa6';



const BannerImg2 =  {
    backgroundImage: `url(${Banner})`,
    backgroundPosition:'bottom',
    backgroundRepeat :'no-repeat',
    backgroundSize: "cover",
    height:"100%",
    width :"100%",
};

const FooterLinks = [
    {
        title: "Home",
        link:'/#'

    },
    {
        title: "About",
        link: '/#about'
    },
    {
        title: "Contact",
        link: '/#contact'
    },
    {
        title: "Blog",
        link:"/#"
    }
]

const Footer = () => {
  return (
    <div  style={BannerImg2} className='text-white mb-20'>
      <div className='container'>
        <div data-aos="zoom-in"
          className='grid md:grid-cols-4 pb-44 pt-5'>
            {/* company details */}
            <div className='py-8 px-3'>
                <h1 className='sm:text-3xl text-xl font-bold sm:text-left text-justify mb-3 flex items-center gap-3'>
                    <img src={footerLogo}
                    className='max-w-[50px]'/>
                    Shopsy
                </h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure minima ullam dignissimos libero a inventore.</p>
            </div>
            {/* footer link */}
            <div className='grid grid-cols-2 sm:grid-cols-3 gap-4 '>
                <div>
                    <div className='w-[300px] py-8 px-6'>
                            <h1 className='sm:text-2xl text-xl
                            font-bold sm: text-justify mb-3'>
                                Important Links
                            </h1>
                            <ul className='flex flex-col gap-3'>
                                {
                                    FooterLinks.map((link) =>(
                                        <li className='cursor-pointer
                                        hover:text-primary
                                        hover:translate-x-1 duration-300
                                        text-gray-200' key={link.title}>
                                            <span>{link.title}</span>
                                        </li>
                                    ))
                                }
                            </ul>
                    </div>

                    
                </div>

                
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-3 gap-4'>
                <div>
                    <div className='w-[300px] py-8 px-6'>
                            <h1 className='sm:text-2xl text-xl
                            font-bold sm:text-left text-justify mb-3'>
                                 Links
                            </h1>
                            <ul className='flex flex-col gap-3'>
                                {
                                    FooterLinks.map((link) =>(
                                        <li className='cursor-pointer
                                        hover:text-primary
                                        hover:translate-x-1 duration-300
                                        text-gray-200' key={link.title}>
                                            <span>{link.title}</span>
                                        </li>
                                    ))
                                }
                            </ul>
                    </div>

                    
                </div>
               
                </div>
 {/* social link */}

                <div className='w-[500px] grid grid-cols-2 sm:grid-cols-4 gap-4'>
                      <div className='py-2 px-2'>
                    <div className='flex items-centor gap-4 mt-6'>
                        <a href='#'>
                            <FaInstagram className='text-3xl'/>
                        </a>
                        <a href='#'>
                            <FaFacebook className='text-3xl'/>

                        </a>

                        <a href='#'>
                                <FaLinkedin className='text-3xl'/>
                        </a>
                    </div>
                    <div className='mt-6'>
                        <div className='w-[200px] flex items-center gap-4 mt-3'>
                                <FaLocationArrow className='text-2xl'/>
                                <p>Noida, Uttar Pradesh</p>
                        </div>
                        <div className=' w-[200px] flex items-center gap-4 mt-4'>
                                <FaMobileScreen className='text-2xl'/>
                                <p>+91 123456789</p>
                        </div>
                    </div>

                
            </div>

                </div>
          


        </div>
      </div>
    </div>
  )
}



export default Footer
