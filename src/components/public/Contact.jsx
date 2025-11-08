import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Mail } from 'lucide-react'


const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Address',
      content: '123 Galle Road, Colombo 03, Sri Lanka',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Opening Hours',
      content: 'Mon - Sun: 8:00 AM - 10:00 PM',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      content: '+94 77 123 4567',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      content: 'hello@cafekumbuk.lk',
    },
  ]

  return (
    <section className="section-padding bg-white" id="contact">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-coffee-600 mb-4">
            Visit Us
          </h2>
          <p className="text-lg text-coffee-400">
            We'd love to see you at Café Kumbuk
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4 p-6 card"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex-shrink-0 w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center text-sage-500">
                  {info.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-coffee-600 mb-1">
                    {info.title}
                  </h3>
                  <p className="text-coffee-400">{info.content}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Map */}
          <motion.div
            className="rounded-2xl overflow-hidden shadow-lg h-96"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.798467390061!2d79.8472449!3d6.9120934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae259692f0e8f71%3A0x7a1c7b0b0b0b0b0b!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Café Kumbuk Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact