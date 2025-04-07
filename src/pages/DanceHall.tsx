import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Music, Users, Star, Calendar } from 'lucide-react';

export default function DanceHall() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="relative h-[70vh]">
        <div 
          className="absolute inset-0 z-0" 
          style={{
            backgroundImage: 'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlH2sygxlvVN4eX8FO886Wt_JyOtaQ_zTstA&s)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.4)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900" />
        <div className="relative z-10 h-full flex flex-col justify-end p-8 max-w-6xl mx-auto">
          <Link to="/" className="absolute top-8 left-8 flex items-center text-white hover:text-emerald-400 transition-colors">
            <ChevronLeft className="w-6 h-6 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-4">Back 40 Dance Hall</h1>
          <p className="text-xl text-gray-300 max-w-2xl">Your premier destination for live music, dancing, and unforgettable events in Elba.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">Event Venue & Entertainment</h2>
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <Music className="w-6 h-6 text-emerald-400 mr-3" />
                <span>Open Jams</span>
              </div>
              <div className="flex items-center">
                <Users className="w-6 h-6 text-emerald-400 mr-3" />
                <span>Capacity: 50+ guests</span>
              </div>
              <div className="flex items-center">
                <Star className="w-6 h-6 text-emerald-400 mr-3" />
                <span>''</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-6 h-6 text-emerald-400 mr-3" />
                <span>Available for private events</span>
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-gray-300">From country to rock, we host diverse musical talents and provide the perfect atmosphere for dancing and socializing.</p>
              <p className="text-gray-300">Available for private events, and regular weekend entertainment.</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Venue Features</h3>
              <ul className="space-y-2 text-gray-300">
                <li>✓  Stage for live performances </li>
                <li>✓ </li>
                <li>✓ </li>
                <li>✓ </li>
                <li>✓ </li>
                <li>✓ Ample parking</li>
              </ul>
              <button 
                onClick={() => document.getElementById('book-call')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full mt-6 py-4 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-semibold transition-all duration-300"
              >
                Book Venue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}