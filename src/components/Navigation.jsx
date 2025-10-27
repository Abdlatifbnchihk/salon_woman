import React from "react";
import { IoMdClose } from "react-icons/io";
import { MdMenu } from "react-icons/md";
import { LuFlower2 } from "react-icons/lu";
import { useState, useEffect } from 'react'

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'about', 'gallery', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial position
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2 animate-fadeIn cursor-pointer">
            <LuFlower2 className="w-8 h-8 text-rose-400" />
            <span className="font-display text-2xl font-bold bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent">
              Luxe Beauty
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 animate-fadeIn delay-200">
            <a href="#home" className={`transition-colors duration-300 ${
              activeSection === 'home' 
                ? 'text-rose-500 font-semibold' 
                : 'text-gray-700 hover:text-rose-500'
            }`}>Home</a>
            <a href="#services" className={`transition-colors duration-300 ${
              activeSection === 'services' 
                ? 'text-rose-500 font-semibold' 
                : 'text-gray-700 hover:text-rose-500'
            }`}>Services</a>
            <a href="#about" className={`transition-colors duration-300 ${
              activeSection === 'about' 
                ? 'text-rose-500 font-semibold' 
                : 'text-gray-700 hover:text-rose-500'
            }`}>About</a>
            <a href="#gallery" className={`transition-colors duration-300 ${
              activeSection === 'gallery' 
                ? 'text-rose-500 font-semibold' 
                : 'text-gray-700 hover:text-rose-500'
            }`}>Gallery</a>
            <a href="#contact" className={`transition-colors duration-300 ${
              activeSection === 'contact' 
                ? 'text-rose-500 font-semibold' 
                : 'text-gray-700 hover:text-rose-500'
            }`}>Contact</a>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="hidden md:block bg-gradient-to-r from-rose-400 to-pink-600 text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 animate-fadeIn delay-300 cursor-pointer">
              Book Now
            </button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-700 hover:text-rose-500 hover:bg-rose-50 transition-all duration-300 cursor-pointer"
            >
              {isMenuOpen ? (
                <IoMdClose className="w-6 h-6" />
              ) : (
                <MdMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen 
            ? 'max-h-96 opacity-100 visible' 
            : 'max-h-0 opacity-0 invisible'
        }`}>
          <div className="px-2 pt-2 pb-6 space-y-1 bg-white/95 backdrop-blur-md rounded-b-2xl shadow-lg">
            <a
              href="#home"
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg transition-all duration-300 ${
                activeSection === 'home'
                  ? 'text-rose-500 bg-rose-50 font-semibold'
                  : 'text-gray-700 hover:text-rose-500 hover:bg-rose-50'
              }`}
            >
              Home
            </a>
            <a
              href="#services"
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg transition-all duration-300 ${
                activeSection === 'services'
                  ? 'text-rose-500 bg-rose-50 font-semibold'
                  : 'text-gray-700 hover:text-rose-500 hover:bg-rose-50'
              }`}
            >
              Services
            </a>
            <a
              href="#about"
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg transition-all duration-300 ${
                activeSection === 'about'
                  ? 'text-rose-500 bg-rose-50 font-semibold'
                  : 'text-gray-700 hover:text-rose-500 hover:bg-rose-50'
              }`}
            >
              About
            </a>
            <a
              href="#gallery"
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg transition-all duration-300 ${
                activeSection === 'gallery'
                  ? 'text-rose-500 bg-rose-50 font-semibold'
                  : 'text-gray-700 hover:text-rose-500 hover:bg-rose-50'
              }`}
            >
              Gallery
            </a>
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg transition-all duration-300 ${
                activeSection === 'contact'
                  ? 'text-rose-500 bg-rose-50 font-semibold'
                  : 'text-gray-700 hover:text-rose-500 hover:bg-rose-50'
              }`}
            >
              Contact
            </a>
            <div className="px-4 pt-4">
              <button className="w-full bg-gradient-to-r from-rose-400 to-pink-600 text-white px-6 py-3 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
