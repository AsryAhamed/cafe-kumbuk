import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Leaf, Heart, Coffee } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const features = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: '100% Plant-Based',
      description: 'All our dishes are crafted with love using only plant-based ingredients.',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Made with Love',
      description: 'Every meal is prepared fresh with care and attention to detail.',
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: 'Premium Coffee',
      description: 'Sourced from the finest local farms, brewed to perfection.',
    },
  ]

  return (
    <section ref={ref} className="section-padding bg-white" id="about">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-coffee-600 mb-4">
            Welcome to Café Kumbuk
          </h2>
          <p className="text-lg text-coffee-400 max-w-3xl mx-auto">
            A sanctuary for plant-based food lovers. We believe in serving delicious, 
            sustainable meals that nourish both body and soul.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="card p-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-sage-100 rounded-full mb-6 text-sage-500">
                {feature.icon}
              </div>
              <h3 className="text-xl font-display font-semibold text-coffee-600 mb-3">
                {feature.title}
              </h3>
              <p className="text-coffee-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Story Section */}
        <motion.div
          className="mt-16 grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div>
            <h3 className="text-3xl font-display font-bold text-coffee-600 mb-4">
              Our Story
            </h3>
            <p className="text-coffee-400 mb-4">
              Founded in the heart of Colombo, Café Kumbuk started with a simple vision: 
              to create a space where everyone can enjoy delicious, wholesome food that's 
              kind to the planet.
            </p>
            <p className="text-coffee-400">
              From our all-day breakfast to our innovative plant-based burgers, every dish 
              tells a story of sustainability, creativity, and passion for great food.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2071"
              alt="Café Interior"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About