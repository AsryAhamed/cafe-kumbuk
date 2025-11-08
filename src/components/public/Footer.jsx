import React from 'react'
import { Coffee, Facebook, Instagram, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-coffee-600 text-cream-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-8 h-8" />
              <span className="text-2xl font-display font-bold">Café Kumbuk</span>
            </div>
            <p className="text-cream-200">
              Plant-based perfection in every bite and sip.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-cream-200 hover:text-cream-50 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-cream-200 hover:text-cream-50 transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-cream-200 hover:text-cream-50 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold mb-4">Opening Hours</h3>
            <ul className="space-y-2 text-cream-200">
              <li>Monday - Friday: 8AM - 10PM</li>
              <li>Saturday - Sunday: 9AM - 11PM</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-cream-50 text-coffee-600 rounded-full flex items-center justify-center hover:bg-sage-500 hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-cream-50 text-coffee-600 rounded-full flex items-center justify-center hover:bg-sage-500 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-cream-50 text-coffee-600 rounded-full flex items-center justify-center hover:bg-sage-500 hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-cream-200/20 pt-8 text-center text-cream-200">
          <p>&copy; {new Date().getFullYear()} Café Kumbuk. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
