import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './Header';

function App() {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState('');
  const [moveInDate, setMoveInDate] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [currentCitySlide, setCurrentCitySlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const ukCities = [
    { name: 'London', image: '🏙️', universities: ['Imperial College', 'UCL', 'Kings College', 'LSE'], properties: 2847 },
    { name: 'Manchester', image: '🏭', universities: ['University of Manchester', 'Manchester Met'], properties: 1523 },
    { name: 'Birmingham', image: '🏘️', universities: ['University of Birmingham', 'Birmingham City University'], properties: 1234 },
    { name: 'Edinburgh', image: '🏰', universities: ['University of Edinburgh', 'Edinburgh Napier'], properties: 987 },
    { name: 'Glasgow', image: '🌉', universities: ['University of Glasgow', 'Strathclyde University'], properties: 756 },
    { name: 'Liverpool', image: '⚓', universities: ['University of Liverpool', 'Liverpool John Moores'], properties: 654 }
  ];

  const properties = [
    {
      id: 1,
      name: "Vita Student London",
      location: "King's Cross, London",
      price: "£275/week",
      image: "🏢",
      rating: 4.8,
      reviews: 234,
      amenities: ["Gym", "Study Rooms", "Cinema", "Roof Terrace"],
      university: "UCL",
      available: true,
      type: "Student Halls"
    },
    {
      id: 2,
      name: "iQ Student Accommodation",
      location: "Manchester City Centre",
      price: "£195/week",
      image: "🏠",
      rating: 4.6,
      reviews: 189,
      amenities: ["WiFi", "Laundry", "Common Room", "24/7 Security"],
      university: "University of Manchester",
      available: true,
      type: "Private Halls"
    },
    {
      id: 3,
      name: "Chapter Kings Cross",
      location: "Kings Cross, London",
      price: "£325/week",
      image: "🌟",
      rating: 4.9,
      reviews: 342,
      amenities: ["Pool Table", "Gym", "Study Areas", "Social Events"],
      university: "Imperial College",
      available: false,
      type: "Premium Halls"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      university: "Imperial College London",
      rating: 5,
      text: "Amazing experience! The platform made finding accommodation so easy. The property was exactly as described.",
      location: "London",
      year: "2nd Year"
    },
    {
      name: "Rajesh Patel",
      university: "University of Manchester",
      rating: 5,
      text: "Great support team and excellent properties. Highly recommend for international students.",
      location: "Manchester",
      year: "1st Year"
    },
    {
      name: "Emma Williams",
      university: "University of Edinburgh",
      rating: 4,
      text: "Found my perfect student accommodation within days. The booking process was seamless.",
      location: "Edinburgh",
      year: "3rd Year"
    }
  ];

  useEffect(() => {
    const cityInterval = setInterval(() => {
      setCurrentCitySlide((prev) => (prev + 1) % Math.ceil(ukCities.length / 3));
    }, 4000);

    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => {
      clearInterval(cityInterval);
      clearInterval(testimonialInterval);
    };
  }, []);

  const handleSearch = () => {
    console.log('Searching for:', { selectedCity, selectedUniversity, moveInDate });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section with Advanced Search */}
      <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Your Dream Student Home
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                Awaits in the UK
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Discover verified student accommodations near top UK universities. 
              Book with confidence, live with comfort.
            </p>
          </div>
          
          {/* Advanced Search Form */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-6xl mx-auto transform hover:scale-105 transition-transform duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1">
                <label className="block text-gray-700 text-sm font-semibold mb-3">🏙️ City</label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="">Select City</option>
                  {ukCities.map((city, index) => (
                    <option key={index} value={city.name}>{city.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="lg:col-span-2">
                <label className="block text-gray-700 text-sm font-semibold mb-3">🎓 University</label>
                <select
                  value={selectedUniversity}
                  onChange={(e) => setSelectedUniversity(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  disabled={!selectedCity}
                >
                  <option value="">Select University</option>
                  {selectedCity && ukCities.find(city => city.name === selectedCity)?.universities.map((uni, index) => (
                    <option key={index} value={uni}>{uni}</option>
                  ))}
                </select>
              </div>
              
              <div className="lg:col-span-1">
                <label className="block text-gray-700 text-sm font-semibold mb-3">📅 Move-in Date</label>
                <input
                  type="date"
                  value={moveInDate}
                  onChange={(e) => setMoveInDate(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <button 
                onClick={handleSearch}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-12 rounded-xl text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
              >
                🔍 Search Student Homes
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Cities Carousel */}
      <div id="cities" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Popular UK Student Cities</h2>
            <p className="text-xl text-gray-600">Discover amazing student accommodations across the UK</p>
          </div>
          
          <div className="relative">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentCitySlide * 100}%)` }}
              >
                {Array.from({ length: Math.ceil(ukCities.length / 3) }, (_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {ukCities.slice(slideIndex * 3, slideIndex * 3 + 3).map((city, index) => (
                        <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                          <div className="text-center">
                            <div className="text-6xl mb-4">{city.image}</div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">{city.name}</h3>
                            <p className="text-blue-600 font-semibold mb-4">{city.properties} Properties</p>
                            <div className="space-y-2">
                              {city.universities.slice(0, 2).map((uni, uniIndex) => (
                                <div key={uniIndex} className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full">
                                  {uni}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div id="rooms" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Student Accommodations</h2>
            <p className="text-xl text-gray-600">Hand-picked premium properties for students</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <div key={property.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                    <span className="text-6xl">{property.image}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 text-sm font-semibold text-gray-700">
                    {property.type}
                  </div>
                  {!property.available && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold">Sold Out</span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{property.name}</h3>
                      <p className="text-gray-600 text-sm">{property.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">{property.price}</div>
                      <div className="flex items-center mt-1">
                        <span className="text-yellow-400">⭐</span>
                        <span className="text-sm text-gray-600 ml-1">{property.rating} ({property.reviews})</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-purple-600 font-medium mb-2">📍 Near {property.university}</p>
                    <div className="flex flex-wrap gap-2">
                      {property.amenities.map((amenity, index) => (
                        <span key={index} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button
                      onClick={() => setSelectedRoom(property)}
                      disabled={!property.available}
                      className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                        property.available
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {property.available ? '🏠 Book Now' : 'Sold Out'}
                    </button>
                    <button className="px-4 py-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 font-semibold">
                      👁️ View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Carousel */}
      <div className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Students Say</h2>
            <p className="text-xl text-gray-600">Real experiences from real students</p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-2xl">⭐</span>
                ))}
              </div>
              <p className="text-xl text-gray-700 mb-6 italic">"{testimonials[currentTestimonial].text}"</p>
              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl">
                  {testimonials[currentTestimonial].name.charAt(0)}
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-gray-800">{testimonials[currentTestimonial].name}</h4>
                  <p className="text-gray-600">{testimonials[currentTestimonial].year} • {testimonials[currentTestimonial].university}</p>
                  <p className="text-blue-600 text-sm">{testimonials[currentTestimonial].location}</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">🎓</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Best Students Hall</h3>
                  <p className="text-sm text-gray-400">UK Student Accommodation</p>
                </div>
              </div>
              <p className="text-gray-400">Your trusted partner for finding the perfect student accommodation across the UK.</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Find Rooms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Universities</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cities</a></li>
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
              <div className="flex space-x-4 mb-4">
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">📘</a>
                <a href="#" className="w-10 h-10 bg-blue-400 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors">🐦</a>
                <a href="#" className="w-10 h-10 bg-pink-600 rounded-lg flex items-center justify-center hover:bg-pink-700 transition-colors">📷</a>
              </div>
              <p className="text-gray-400 text-sm">📧 hello@beststudentshall.co.uk</p>
              <p className="text-gray-400 text-sm">📞 +44 20 1234 5678</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Best Students Hall. All rights reserved. Made with ❤️ for students.</p>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-8 transform scale-100 transition-transform duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Book Your Room</h3>
              <button
                onClick={() => setSelectedRoom(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>
            
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-gray-800">{selectedRoom.name}</h4>
              <p className="text-gray-600 mb-2">{selectedRoom.location}</p>
              <p className="text-2xl font-bold text-blue-600 mb-4">{selectedRoom.price}</p>
              <div className="flex items-center mb-4">
                <span className="text-yellow-400">⭐</span>
                <span className="text-gray-600 ml-1">{selectedRoom.rating} ({selectedRoom.reviews} reviews)</span>
              </div>
              <p className="text-sm text-gray-600">
                University: {selectedRoom.university}<br/>
                Move-in Date: {moveInDate || 'Please select date'}
              </p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setSelectedRoom(null)}
                className="flex-1 py-3 px-6 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl transition-all duration-200 font-semibold"
              >
                Cancel
              </button>
              <button className="flex-1 py-3 px-6 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white rounded-xl transition-all duration-200 font-semibold shadow-lg">
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
