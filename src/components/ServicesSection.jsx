import React from 'react';
import { LuScissors, LuSparkles, LuFlower2 } from "react-icons/lu";
import { FaRegHeart, FaStar } from "react-icons/fa";

export default function ServicesSection() {
  const services = [
    {
      icon: LuScissors,
      title: 'Hair Styling',
      description: 'Expert cuts, colors, and styling for every occasion',
      price: 'From $80',
      gradient: 'from-rose-400 to-pink-500'
    },
    {
      icon: LuSparkles,
      title: 'Nail Art',
      description: 'Manicures, pedicures, and custom nail designs',
      price: 'From $45',
      gradient: 'from-pink-400 to-purple-500'
    },
    {
      icon: FaRegHeart,
      title: 'Spa Treatments',
      description: 'Relaxing facials, massages, and body treatments',
      price: 'From $90',
      gradient: 'from-purple-400 to-rose-500'
    },
    {
      icon: LuFlower2,
      title: 'Makeup',
      description: 'Professional makeup for any event or photoshoot',
      price: 'From $60',
      gradient: 'from-rose-400 to-orange-400'
    },
    {
      icon: LuSparkles,
      title: 'Skincare',
      description: 'Advanced skincare treatments and consultations',
      price: 'From $75',
      gradient: 'from-pink-400 to-rose-500'
    },
    {
      icon: FaStar,
      title: 'Bridal Package',
      description: 'Complete beauty package for your special day',
      price: 'From $350',
      gradient: 'from-purple-400 to-pink-500'
    }
  ]

  return (
    <section id="services" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fadeInUp">
            Our Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto animate-fadeInUp delay-200">
            Indulge in our comprehensive range of beauty treatments designed to make you look and feel amazing
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 cursor-pointer animate-scaleIn border border-pink-100 hover:border-rose-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {service.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-rose-600 font-semibold text-lg">{service.price}</span>
                <button className="text-rose-600 hover:text-rose-700 font-medium group-hover:translate-x-2 transition-transform duration-300 cursor-pointer">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
