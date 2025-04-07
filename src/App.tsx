import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, TrendingUp, Bot as Boat, ShoppingBag, Calendar, ChevronRight, BookIcon as TiktokIcon } from 'lucide-react';
import PeaRiver from './pages/PeaRiver';
import TradingPost from './pages/TradingPost';
import DanceHall from './pages/DanceHall';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferences: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <Routes>
      <Route path="/" element={
        <div className="min-h-screen bg-gray-900 text-white">
          {/* Hero Section */}
          <header className="relative h-[90vh] sm:h-screen flex items-center justify-center overflow-hidden">
            <div 
              className="absolute inset-0 z-0" 
              style={{
                backgroundImage: 'url(https://waterdata.usgs.gov/nwisweb/local/state/al/text/02364500web.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'brightness(0.4)'
              }}
            />
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
              <h1 className="text-4xl sm:text-6xl font-bold mb-4 sm:mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-blue-500">
                Back 40 Environment
              </h1>
              <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-gray-300">
                Your Gateway to Pea River Adventures
              </p>
              <button 
                onClick={() => document.getElementById('book-call')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-emerald-500 hover:bg-emerald-600 rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Book Your Adventure
              </button>
            </div>
          </header>

          {/* Services Section */}
          <section className="py-16 sm:py-20 px-4 bg-gray-800">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center">Our Services</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {[
                  {
                    title: 'Pea River Outdoors',
                    description: 'Pea River Outdoors, located in Elba, Alabama, by the Elba Boat Landing, is your launchpad for Pea River adventures. We provide kayak and canoe rentals and shuttle services for paddlers of all skill levels.',
                    price: '',
                    link: '/pea-river'
                  },
                  {
                    title: 'Back 40 Trading Post',
                    description: '',
                    price: '',
                    link: '/trading-post'
                  },
                  {
                    title: 'Back 40 Dance Hall',
                    description: '',
                    price: '',
                    link: '/dance-hall'
                  }
                ].map((service, index) => (
                  <Link 
                    key={index}
                    to={service.link}
                    className="p-6 rounded-lg bg-gray-900 border border-gray-700 hover:border-emerald-500 transition-all duration-300 group"
                  >
                    <div className="mb-4">{service.icon}</div>
                    <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-gray-400 mb-4">{service.description}</p>
                    <p className="text-2xl font-bold text-emerald-400">{service.price}</p>
                    <ChevronRight className="w-6 h-6 mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Book a Call Section */}
          <section id="book-call" className="py-16 sm:py-20 px-4 bg-gray-800">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center"> [Our online system is currently unavailable, Please call us!] Book Your Adventure Online or Call us! (334) 494-5330) </h2>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-emerald-500 focus:outline-none"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-emerald-500 focus:outline-none"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-emerald-500 focus:outline-none"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
                <textarea
                  placeholder="Tell us about your adventure preferences"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-emerald-500 focus:outline-none"
                  value={formData.preferences}
                  onChange={(e) => setFormData({...formData, preferences: e.target.value})}
                />
                <button
                  type="submit"
                  className="w-full py-3 sm:py-4 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-semibold transition-all duration-300"
                >
                  Schedule Your Call
                </button>
              </form>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 px-4 bg-gray-900">
            <div className="max-w-6xl mx-auto">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">Contact Us</h3>
                  <div className="space-y-2">
                    <p className="flex items-center"><MapPin className="w-5 h-5 mr-2" /> Elba, Alabama</p>
                    <p className="flex items-center"><Phone className="w-5 h-5 mr-2" /> (334) 494-5330 </p>
                    <p className="flex items-center break-all"><Mail className="w-5 h-5 mr-2" /> back40environment@yahoo.com</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    <a href="#" className="hover:text-emerald-400 transition-colors">
                      <Facebook className="w-6 h-6" />
                    </a>
                    <a href="#" className="hover:text-emerald-400 transition-colors">
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a href="#" className="hover:text-emerald-400 transition-colors">
                      <Twitter className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
                <p>&copy; {new Date().getFullYear()} Back 40 Environment. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      } />
      <Route path="/pea-river" element={<PeaRiver />} />
      <Route path="/trading-post" element={<TradingPost />} />
      <Route path="/dance-hall" element={<DanceHall />} />
    </Routes>
  );
}

export default App;