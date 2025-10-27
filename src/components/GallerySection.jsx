import React from 'react'

const image1 = 'https://mocha-cdn.com/019a227f-dfeb-761e-a1fd-e7afc134345a/spa-products.jpg';
const image2 = 'https://salonbizsoftware.com/wp-content/uploads/elementor/thumbs/Various-hair-stylist-tools-on-pink-background-r72m8pci8i26khussparh9eywud3o7jcoraycr654c.jpg';
const image3 = 'https://www.redken.com/dw/image/v2/AAFM_PRD/on/demandware.static/-/Sites-redken-us-Library/default/dwecb0e91a/images/offer-page/DEC-2024/redken-dtc-2024-tentpole-haircare-treatments-690x363.jpg?sw=400&q=90';

const images = [
  {
    src: image2,
  },
  {
    src: image1,
  },
  {    src: image3,
  },
]  



export default function GallerySection() {
  return (
    <section id="gallery" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fadeInUp">
            Our Gallery
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto animate-fadeInUp delay-200">
            Take a peek at our stunning salon and beautiful transformations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 animate-scaleIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img 
                src={item.src}
                alt={`Gallery ${item}`}
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-display text-xl font-semibold mb-2">Beauty Treatment</h3>
                  <p className="text-sm">Professional service with care</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
