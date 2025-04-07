import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Clock, MapPin, Droplets, Sun, Users, Shield, Compass, Bot as Boat } from 'lucide-react';

export default function PeaRiver() {
  const services = [
    {
      title: "Pirate Island Run",
      price: "2 Miles",
      duration: "1+ hours",
      description: "Perfect for beginners, this trip covers the scenic upper Pea River route.",
      features: [
        "",
        "",
        "",
        ""
      ]
    },
    {
      title: "Big Creek Run",
      price: "6.5 Miles",
      duration: "3+ hours",
      description: "Experience more of the river with lunch included and extra exploration time.",
      features: [
        "",
        "",
        "",
        ""
      ]
    },
    {
      title: "Weeks to Elba",
      price: "9.4 Miles",
      duration: "4-6 Hours",
      description: "A unique evening experience under the stars with LED-lit kayaks.",
      features: [
        "",
        "",
        "",
        ""
      ]
    },
    {
      title: "Elba to Williams",
      price: "18 Miles",
      duration: "6-8 hours",
      description: "",
      features: [
        "",
        "",
        "",
        ""
      ]
    },
    {
      title: "Events",
      price: "",
      duration: "",
      description: "",
      features: [
        "",
        "",
        "",
        ""
      ]
    },
  ];

  const rentals = [
    {
      type: "Kayak Rentals",
      hourly: "$40",
      daily: "",
     includes: ["Paddle", "Life jacket", "Basic instruction", "Dry Bag"]
    },
    {
      type: "Canoe Rentals",
      hourly: "$50",
      daily: "",
      includes: ["2 Paddles", "2 Life jackets", "Basic instruction", "Dry bag"]
    },
    {
      type: "Shuttle Fees",
      hourly: "$20/Boat",
      daily: "",
      includes: ["Shuttles within Coffee, County", "Contact for other shuttle information"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative h-[70vh]">
        <div 
          className="absolute inset-0 z-0" 
          style={{
            backgroundImage: 'url(https://img1.wsimg.com/isteam/ip/1cfb43da-ef5c-4e70-80c8-96ffa83c1d0f/blob-0ce8439.png/:/cr=t:17.53%25,l:17.53%25,w:64.94%25,h:64.94%25)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(.75)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900" />
        <div className="relative z-10 h-full flex flex-col justify-end p-8 max-w-6xl mx-auto">
          <Link to="/" className="absolute top-8 left-8 flex items-center text-white hover:text-emerald-400 transition-colors">
            <ChevronLeft className="w-6 h-6 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-4">Pea River Outdoors</h1>
          <p className="text-xl text-gray-300 max-w-2xl">Experience the serene beauty of Alabama's Pea River with our guided adventures and quality equipment rentals.</p>
        </div>
      </div>

      {/* Adventures Section */}
      <section className="py-20 px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center"> Our Adventures!</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-6 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                <p className="text-3xl font-bold text-emerald-400 mb-4">{service.price}</p>
                <div className="flex items-center text-gray-300 mb-4">
                  <span>{service.duration}</span>
                </div>
                <p className="text-gray-300 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-300">
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => document.getElementById('book-call')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full mt-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-semibold transition-all duration-300"
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* P.R.O Services */}
      <section className="py-20 px-8 bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Pea River Outdoor Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rentals.map((rental, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-6 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-4">{rental.type}</h3>
                <div className="space-y-2 mb-6">
                  <p className="text-xl text-emerald-400">{rental.hourly}</p>
                  <p className="text-gray-300">{rental.daily}</p>
                  <p className="text-gray-300">{rental.weekend}</p>
                </div>
                <div className="border-t border-gray-700 pt-4">
                  <p className="text-sm text-gray-400 mb-2"></p>
                  <ul className="space-y-2">
                    {rental.includes.map((item, i) => (
                      <li key={i} className="flex items-center text-gray-300">
                        <Compass className="w-4 h-4 mr-2 text-emerald-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  onClick={() => document.getElementById('book-call')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full mt-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-semibold transition-all duration-300"
                >
                  Reserve Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Requirements Section */}
      <section className="py-20 px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Safety & Requirements</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-4">What You Should Bring</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-3 text-emerald-400" />
                  Comfortable water-appropriate clothing
                </li>
                <li className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-3 text-emerald-400" />
                  Water shoes or secure sandals
                </li>
                <li className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-3 text-emerald-400" />
                  Sunscreen and hat
                </li>
                <li className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-3 text-emerald-400" />
                  Water bottle
                </li>
                <li className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-3 text-emerald-400" />
                  Change of clothes
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-4">Safety Guidelines</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-3 text-emerald-400" />
                  Must be 12+ years old for kayaking
                </li>
                <li className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-3 text-emerald-400" />
                  Life jackets must be worn at all times
                </li>
                <li className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-3 text-emerald-400" />
                  Basic swimming ability required
                </li>
                <li className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-3 text-emerald-400" />
                  Follow guide instructions
                </li>
                <li className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-3 text-emerald-400" />
                  No alcohol during activities
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}