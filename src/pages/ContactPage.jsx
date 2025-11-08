import React from 'react'
import { Helmet } from 'react-helmet-async'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import Navbar from '../components/public/Navbar'
import Contact from '../components/public/Contact'
import Footer from '../components/public/Footer'

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | Café Kumbuk</title>
        <meta
          name="description"
          content="Visit Café Kumbuk in Colombo. Find our location, opening hours, and contact information."
        />
      </Helmet>

      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-sage-500 to-sage-600">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-display font-bold text-cream-50 mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Get in Touch
          </motion.h1>
          <motion.p
            className="text-xl text-cream-100"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We'd love to hear from you
          </motion.p>
        </div>
      </section>

      <Contact />
      <Footer />
    </>
  )
}

export default ContactPage