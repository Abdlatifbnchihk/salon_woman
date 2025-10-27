import React from 'react';
import { LuSparkles } from "react-icons/lu";
import { FaRegClock, FaStar } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section id="home" className="relative pt-32 pb-20 px-4 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-300 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300 rounded-full blur-3xl animate-float delay-300"></div>
      </div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="font-display text-5xl md:text-7xl font-bold text-gray-900 leading-tight animate-slideInLeft">
              Discover Your
              <span className="block bg-gradient-to-r from-rose-400 to-pink-600 bg-clip-text text-transparent">
                Inner Beauty
              </span>
            </h1>
            <p className="text-lg text-gray-600 animate-slideInLeft delay-200">
              Experience luxury beauty treatments in our elegant salon. Where elegance meets expertise.
            </p>
            <div className="flex flex-wrap gap-4 animate-slideInLeft delay-300">
              <button className="bg-gradient-to-r from-rose-400 to-pink-600 text-white px-8 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2 cursor-pointer">
                <span>Book Appointment</span>
                <LuSparkles className="w-5 h-5" />
              </button>
              <button className="border-2 border-rose-400 text-rose-600 px-8 py-4 rounded-full hover:bg-rose-50 hover:scale-105 transition-all duration-300 cursor-pointer">
                View Services
              </button>
            </div>
            <div className="flex items-center space-x-6 pt-4 animate-slideInLeft delay-400">
              <div className="flex items-center space-x-2">
                <FaStar className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="text-sm text-gray-600">5.0 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaRegClock className="w-5 h-5 text-rose-400" />
                <span className="text-sm text-gray-600">Open Daily</span>
              </div>
            </div>
          </div>
          
          <div className="relative animate-slideInRight">
            <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-pink-600 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
            <img 
              src="https://mocha-cdn.com/019a227f-dfeb-761e-a1fd-e7afc134345a/hero-beauty.jpg"
              alt="Beauty Salon"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
