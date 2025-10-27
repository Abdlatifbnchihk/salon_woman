import React from 'react';
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { LuSparkles } from "react-icons/lu";

export default function ContactSection() {
  const contactInfo = [
    {
      icon: FaPhoneAlt,
      title: 'Call Us',
      info: '+1 (555) 123-4567',
      gradient: 'from-rose-400 to-pink-500'
    },
    {
      icon: MdOutlineMailOutline,
      title: 'Email Us',
      info: 'hello@luxebeauty.com',
      gradient: 'from-pink-400 to-purple-500'
    },
    {
      icon: FaLocationDot,
      title: 'Visit Us',
      info: '123 Beauty Avenue, Suite 100',
      gradient: 'from-purple-400 to-rose-500'
    }
  ]

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-white to-rose-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fadeInUp">
            Get In Touch
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto animate-fadeInUp delay-200">
            Book your appointment today and experience the luxury you deserve
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((contact, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 text-center animate-scaleIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${contact.gradient} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <contact.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display text-xl font-semibold text-gray-900 mb-2">
                {contact.title}
              </h3>
              <p className="text-gray-600">{contact.info}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 animate-fadeInUp">
          <form className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="px-6 py-4 bg-pink-50 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="px-6 py-4 bg-pink-50 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="px-6 py-4 bg-pink-50 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
            />
            <input
              type="text"
              placeholder="Service Type"
              className="px-6 py-4 bg-pink-50 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="md:col-span-2 px-6 py-4 bg-pink-50 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
            ></textarea>
            <button
              type="submit"
              className="md:col-span-2 bg-gradient-to-r from-rose-400 to-pink-600 text-white px-8 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Send Message</span>
              <LuSparkles className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
