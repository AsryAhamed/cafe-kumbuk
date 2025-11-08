import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'

const FloatingReserveButton = () => {
  const whatsappNumber = '+94771234567' // Replace with actual number
  const message = 'Hi! I would like to reserve a table at Café Kumbuk.'

  return (
    <motion.a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-sage-500 text-white p-4 rounded-full shadow-lg hover:bg-sage-600 transition-colors duration-300 z-50 flex items-center gap-2 group"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <Phone className="w-6 h-6" />
      <span className="hidden group-hover:inline-block font-semibold whitespace-nowrap mr-2">
        Reserve Now
      </span>
    </motion.a>
  )
}

export default FloatingReserveButton