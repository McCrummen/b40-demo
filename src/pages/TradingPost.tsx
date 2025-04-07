import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Search, Tag, MapPin, Phone, Star, Filter, ArrowUpDown } from 'lucide-react';

export default function TradingPost() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const categories = [
    'all',
    'outdoor gear',
    'clothing',
    'home goods',
    'furniture',
    'electronics',
    'tools'
  ];

  const items = [
    {
      title: "Vintage Camping Lantern",
      price: "$25",
      category: "outdoor gear",
      condition: "Good",
      location: "Elba Store",
      image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
      title: "Handcrafted Cedar Coffee Table",
      price: "$150",
      category: "furniture",
      condition: "Excellent",
      location: "Trading Post",
      image: "https://images.unsplash.com/photo-1532372320978-9d7d56da7e5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
      title: "Back 40 Environment T-Shirt",
      price: "$20",
      category: "clothing",
      condition: "New",
      location: "Pea River Store",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
      title: "Vintage Fishing Gear Set",
      price: "$45",
      category: "outdoor gear",
      condition: "Good",
      location: "Trading Post",
      image: "https://images.unsplash.com/photo-1542372147193-a7aca54abcd5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    }
  ];

  const filteredItems = items
    .filter(item => 
      (category === 'all' || item.category === category) &&
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => sortBy === 'price-asc' ? 
      parseInt(a.price.slice(1)) - parseInt(b.price.slice(1)) : 
      sortBy === 'price-desc' ? 
      parseInt(b.price.slice(1)) - parseInt(a.price.slice(1)) : 
      0
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative h-[50vh]">
        <div 
          className="absolute inset-0 z-0" 
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.5)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900" />
        <div className="relative z-10 h-full flex flex-col justify-end p-8 max-w-6xl mx-auto">
          <Link to="/" className="absolute top-8 left-8 flex items-center text-white hover:text-emerald-400 transition-colors">
            <ChevronLeft className="w-6 h-6 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-4">Back 40 Trading Post</h1>
          <p className="text-xl text-gray-300 max-w-2xl">Discover unique treasures and outdoor gear at our local marketplace.</p>
        </div>
      </div>

      {/* Marketplace Section */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          {/* Search and Filters */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[300px]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search items..."
                    className="w-full pl-10 pr-4 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:border-emerald-500 focus:outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <select
                className="px-4 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:border-emerald-500 focus:outline-none"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    category === cat 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                  onClick={() => setCategory(cat)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Items Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div key={index} className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <span className="text-emerald-400 font-bold">{item.price}</span>
                  </div>
                  <div className="space-y-2 text-sm text-gray-300">
                    <div className="flex items-center">
                      <Tag className="w-4 h-4 mr-2 text-emerald-400" />
                      {item.condition}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-emerald-400" />
                      {item.location}
                    </div>
                  </div>
                  <button className="w-full mt-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-medium transition-all duration-300">
                    Contact Seller
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Locations */}
      <section className="py-20 px-8 bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Locations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Pea River Store",
                address: "123 River Road, Elba, AL",
                phone: "(334) 555-0123",
                hours: "Mon-Sat: 9AM-6PM"
              },
              {
                name: "Trading Post",
                address: "456 Main Street, Elba, AL",
                phone: "(334) 555-0124",
                hours: "Tue-Sat: 10AM-7PM"
              },
              {
                name: "Thrift Store",
                address: "789 Market St, Elba, AL",
                phone: "(334) 555-0125",
                hours: "Mon-Fri: 9AM-5PM"
              }
            ].map((location, index) => (
              <div key={index} className="bg-gray-900 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4">{location.name}</h3>
                <div className="space-y-3 text-gray-300">
                  <p className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-emerald-400" />
                    {location.address}
                  </p>
                  <p className="flex items-center">
                    <Phone className="w-5 h-5 mr-2 text-emerald-400" />
                    {location.phone}
                  </p>
                  <p className="flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-emerald-400" />
                    {location.hours}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}