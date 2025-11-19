import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, Phone, Mail, MapPin, CheckCircle, BadgeCheck, X } from "lucide-react";

// These paths now point to your local 'public/assets' folder
const products = [
  { 
    id: 1, 
    name: "Turmeric Powder", 
     
    weight: "1 kg", 
    img: "/assets/prod_0.png", 
    fssai: "22824033000332", 
    origin: "Kolkata" 
  },
  { 
    id: 2, 
    name: "Black Pepper", 
     
    weight: "1 kg", 
    img: "/assets/prod_1.png", 
    fssai: "22824033000332", 
    origin: "Kolkata" 
  },
  { 
    id: 3, 
    name: "Black Cardamom", 
    
    weight: "1 kg", 
    img: "/assets/prod_2.png", 
    fssai: "22824033000332", 
    origin: "Kolkata" 
  },
  { 
    id: 4, 
    name: "Sunderban Honey", 
    
    weight: "1 kg", 
    img: "/assets/honey.png", 
    fssai: "22824033000332", 
    origin: "Kolkata" 
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white text-emerald-900 font-sans">

      {/* Header */}
      <header className="bg-emerald-800 text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo - updated to your new logo */}
           <img src="/assets/Logo-TribalHaat-001.jpg" alt="Tribal Haat" className="h-12 w-12 object-cover rounded-full" />
            <div>
              <h1 className="text-xl font-bold tracking-wide">Tribal Haat</h1>
              <p className="text-xs opacity-80">Nature's Purest Gift</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#products" className="hover:text-emerald-200 transition">Products</a>
            <a href="#about" className="hover:text-emerald-200 transition">About</a>
            <a href="#contact" className="bg-white text-emerald-800 px-5 py-2 rounded-full hover:bg-emerald-100 transition shadow-sm">
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="md:hidden bg-emerald-900 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4 text-center">
              <a href="#products" onClick={() => setIsMenuOpen(false)} className="py-2 border-b border-emerald-700">Products</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="py-2 border-b border-emerald-700">About</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="py-2 bg-white text-emerald-900 rounded-md font-bold">Contact</a>
            </div>
          </motion.div>
        )}
      </header>

      <main className="container mx-auto px-6 py-12">
        
        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh] lg:min-h-[500px]">
          <div className="order-2 lg:order-1">
            <motion.div 
              initial={{ x: -30, opacity: 0 }} 
              animate={{ x: 0, opacity: 1 }} 
              transition={{ duration: 0.6 }}
            >
              <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
                Direct from Origins
              </span>
              <h2 className="text-4xl md:text-6xl font-extrabold leading-tight text-emerald-950">
                Authentic Spices <br/>
                <span className="text-emerald-600">& Wild Honey</span>
              </h2>

              <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-lg">
                <strong>Experience the bold aroma of Kalimpong Cardamom, the rich heat of Kerala Pepper, and the pure sweetness of Sundarban Honey.
All 100% Natural and FSSAI Licensed for your trust and safety.</strong>
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#products" className="bg-emerald-700 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-emerald-800 transition font-semibold">
                  Shop Now
                </a>
                <a href="#contact" className="border-2 border-emerald-700 text-emerald-700 px-8 py-3 rounded-xl hover:bg-emerald-50 transition font-semibold">
                  Bulk Enquiries
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 max-w-md">
                <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-emerald-100">
                  <div className="bg-green-100 p-2 rounded-full text-green-700">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-800">100% Natural</div>
                    <div className="text-xs text-gray-500">Chemical-Free</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-emerald-100">
                  <div className="bg-blue-100 p-2 rounded-full text-blue-700">
                    <BadgeCheck size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-800">FSSAI Certified</div>
                    <div className="text-xs text-gray-500">Lic: 22824033000332</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Image Area */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-200 to-amber-100 rounded-full filter blur-3xl opacity-30 -z-10 transform scale-90"></div>
            {/* Using the first product image as hero */}
            {/* Using your logo as hero image */}
<img 
  src="/assets/Logo-TribalHaat-001.jpg" 
  alt="Tribal Haat" 
  className="w-full h-auto object-cover rounded-3xl shadow-2xl" 
/>
          </motion.div>
        </section>

        {/* Products Grid */}
        <section id="products" className="mt-24">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-emerald-900">Our Harvest</h3>
            <div className="h-1 w-20 bg-amber-400 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((p, index) => (
              <motion.div 
                key={p.id} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }} 
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img 
                    src={p.img} 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                  />
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur text-emerald-800 px-3 py-1 rounded-lg text-xs font-bold shadow-sm">
                    {p.weight}
                  </span>
                </div>

                <div className="p-5">
                  <h4 className="font-bold text-lg text-gray-800">{p.name}</h4>
                  <p className="text-emerald-600 font-medium text-sm mb-1">{p.local}</p>
                  
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
                    <MapPin size={12} />
                    <span>{p.origin}</span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">FSSAI Approved</span>
                    <button className="px-4 py-2 bg-emerald-700 text-white text-sm rounded-lg hover:bg-emerald-800 transition">
                      Enquire
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mt-24 bg-emerald-900 text-emerald-50 rounded-3xl p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600 rounded-full filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h4 className="text-3xl font-bold mb-6">About Tribal Haat</h4>
            <p className="text-lg leading-relaxed opacity-90">
              <strong>Tribal Haat connects you with pure, chemical-free products made by tribal communities from Kalimpong, the Sundarbans, and Maharashtra.
We work directly with small farmers who follow traditional methods, ensuring every spice and every drop of honey is natural, honest, and full of real flavour.
Choosing Tribal Haat means supporting rural families while bringing home products you can trust.</strong>
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="mt-24 mb-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <h5 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h5>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-lg text-emerald-700">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Visit Us</p>
                    <p className="text-gray-600 text-sm">13H, DN Ghosh Road, Neelkuthi,Bhwanipore<br/>Kolkata - 700 025</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-lg text-emerald-700">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Call Us</p>
                    <p className="text-gray-600 text-sm">+91 9289218282</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-lg text-emerald-700">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Email Us</p>
                    <p className="text-gray-600 text-sm">bhavishyadevgun@gmail.com <br/> bhavishyadevgun@agritreat.co.in</p>
                  </div>
                </div>
              </div>

              <a href="tel:+918697969757" className="mt-8 w-full block text-center bg-amber-500 text-white py-3 rounded-xl font-bold hover:bg-amber-600 transition">
                Call for Orders
              </a>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <h5 className="text-2xl font-bold text-gray-800 mb-6">Send a Message</h5>
              <form className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Your Name</label>
                  <input type="text" className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition" placeholder="John Doe" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Phone Number</label>
                  <input type="text" className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition" placeholder="+91..." />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Message</label>
                  <textarea className="w-full border border-gray-300 px-4 py-3 rounded-lg h-32 focus:ring-2 focus:ring-emerald-500 outline-none transition resize-none" placeholder="I am interested in buying..." />
                </div>
                <button className="w-full bg-emerald-800 text-white py-3 rounded-xl font-bold hover:bg-emerald-900 transition">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-emerald-950 text-emerald-300 py-8 border-t border-emerald-900">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div>
            <span className="font-bold text-white text-lg">Tribal Haat</span> © {new Date().getFullYear()}
          </div>
          <div className="opacity-80">
            Founder <span className="text-white font-medium"> Bhavishya Devgun</span>
          </div>
          <div className="bg-emerald-900 px-3 py-1 rounded text-xs">
          www.tribalhaat.com
          </div>
        </div>
      </footer>

    </div>
  );
}