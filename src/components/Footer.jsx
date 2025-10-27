import { LuFlower2 } from "react-icons/lu";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-rose-400 to-pink-600 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4 cursor-pointer">
              <LuFlower2 className="w-8 h-8" />
              <span className="font-display text-2xl font-bold">Luxe Beauty</span>
            </div>
            <p className="text-pink-100">
              Your premier destination for beauty and wellness
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-pink-100 hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="text-pink-100 hover:text-white transition-colors">Services</a></li>
              <li><a href="#about" className="text-pink-100 hover:text-white transition-colors">About</a></li>
              <li><a href="#gallery" className="text-pink-100 hover:text-white transition-colors">Gallery</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Hours</h3>
            <ul className="space-y-2 text-pink-100">
              <li>Mon - Fri: 9am - 7pm</li>
              <li>Saturday: 10am - 6pm</li>
              <li>Sunday: 11am - 5pm</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                <FaFacebook className="w-6 h-6" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                <FaInstagram className="w-6 h-6" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                <FaTwitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-pink-300 pt-8 text-center text-pink-100">
          <p>&copy; 2025 Luxe Beauty Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
