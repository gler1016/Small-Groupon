import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search, TrendingUp, Star, Users } from 'lucide-react';
import DealCard from '../components/Common/DealCard';
import { useApp } from '../contexts/AppContext';

const Home: React.FC = () => {
  const { deals, currentLocation, setLocation } = useApp();

  const featuredDeals = deals.filter(deal => deal.featured).slice(0, 6);
  const categories = ['Food & Dining', 'Health & Beauty', 'Activities', 'Travel', 'Shopping', 'Services'];

  const stats = [
    { icon: TrendingUp, label: 'Active Deals', value: '2,500+' },
    { icon: Star, label: 'Average Rating', value: '4.8' },
    { icon: Users, label: 'Happy Customers', value: '150K+' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Amazing Deals
              <span className="block text-orange-300">Near You</span>
            </h1>
            <p className="text-xl md:text-2xl text-teal-100 mb-8 max-w-3xl mx-auto">
              Save up to 70% on restaurants, activities, beauty & wellness, and more in your city.
            </p>
            
            {/* Location Input */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={currentLocation}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter your ZIP code"
                  className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/deals"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Browse All Deals
              </Link>
              <Link
                to="/search"
                className="bg-white/20 hover:bg-white/30 text-white px-8 py-3 rounded-lg font-semibold transition-colors border border-white/30"
              >
                Search Deals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
                    <Icon className="h-8 w-8 text-teal-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Popular Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/deals?category=${encodeURIComponent(category)}`}
                className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all text-center border border-gray-100 hover:border-teal-200"
              >
                <div className="w-12 h-12 bg-teal-100 rounded-lg mx-auto mb-3 flex items-center justify-center group-hover:bg-teal-200 transition-colors">
                  <Search className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-teal-600 transition-colors">
                  {category}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Deals Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Deals</h2>
            <p className="text-gray-600 text-lg">
              Hand-picked deals with the best discounts in your area
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/deals"
              className="inline-flex items-center px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-colors"
            >
              View All Deals
              <Search className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Saving?
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of savvy shoppers who save money every day with our exclusive deals.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors"
          >
            Sign Up Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;