// import { useState } from 'react'

import React from 'react';
import './App.css'
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero";
import Products from './components/Products.jsx';

import AOS from "aos";
import "aos/dist/aos.css"; 
import Banner from './components/Banner.jsx';
import Subscribe from './components/Subscribe.jsx';
import Testimonials from './components/Testimonials.jsx';
import Footer from './components/Footer.jsx';


function App() {
  // const [count, setCount] = useState(0)
  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",       // ist use to scroll up amination effects 
      delay :100,
    })
    AOS.refresh();
  } ,[])






  return (

    <>
        <Navbar/>
        <Hero/>
        <Products/>
        <Banner/>
        <Subscribe/>
        <Products/>
        <Testimonials/>
        <Footer/>

        
</>
  )
}

export default App
