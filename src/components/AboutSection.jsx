import React from 'react';
import { FaStar } from "react-icons/fa";

export default function AboutSection() {
  const features = [
    'Certified professional stylists',
    'Premium organic products',
    'Luxurious and hygienic environment',
    'Personalized beauty consultations'
  ]

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-white to-pink-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative animate-slideInLeft">
            <div className="absolute -top-6 -left-6 w-64 h-64 bg-rose-200 rounded-full blur-3xl opacity-30"></div>
            <img 
              src="https://mocha-cdn.com/019a227f-dfeb-761e-a1fd-e7afc134345a/salon-interior.jpg"
              alt="Salon Interior"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
          
          <div className="space-y-6 animate-slideInRight">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900">
              Where Beauty Meets Excellence
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              With over 15 years of experience, Luxe Beauty Salon has been the premier destination for women seeking exceptional beauty services. Our team of expert stylists and therapists are dedicated to making you look and feel your absolute best.
            </p>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gradient-to-r from-rose-400 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <FaStar className="w-4 h-4 text-white fill-white" />
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
            <button className="mt-6 bg-gradient-to-r from-rose-400 to-pink-600 text-white px-8 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
