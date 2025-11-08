import React from 'react'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/public/Navbar'
import Hero from '../components/public/Hero'
import About from '../components/public/About'
import MenuSection from '../components/public/MenuSection'
import Contact from '../components/public/Contact'
import Footer from '../components/public/Footer'

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Café Kumbuk | Plant-Based Paradise in Colombo</title>
        <meta
          name="description"
          content="Experience the best plant-based cuisine in Colombo. Vegan and vegetarian dishes crafted with love."
        />
      </Helmet>
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <Contact />
      <Footer />
    </>
  )
}

export default Home