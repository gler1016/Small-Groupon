import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import DealCard from '../components/Common/DealCard';
import CategoryFilter from '../components/Common/CategoryFilter';
import { useApp } from '../contexts/AppContext';

const SearchResults: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [localQuery, setLocalQuery] = useState('');

  const {
    deals,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    distance,
    setDistance,
  } = useApp();

  const queryFromUrl = searchParams.get('q') || '';
  
  useEffect(() => {
    if (queryFromUrl) {
      setSearchQuery(queryFromUrl);
      setLocalQuery(queryFromUrl);
    }
  }, [queryFromUrl, setSearchQuery]);

  const categories = ['All', ...Array.from(new Set(deals.map(deal => deal.category)))];

  const searchTerms = searchQuery.toLowerCase().split(' ').filter(term => term.length > 0);
  
  const searchedDeals = deals.filter(deal => {
    if (searchTerms.length === 0) return true;
    
    const searchableText = `${deal.title} ${deal.description} ${deal.vendor} ${deal.category}`.toLowerCase();
    
    return searchTerms.some(term => searchableText.includes(term));
  });

  const filteredDeals = searchedDeals.filter(deal => {
    if (selectedCategory !== 'All' && deal.category !== selectedCategory) {
      return false;
    }
    
    if (deal.discountPrice < priceRange[0] || deal.discountPrice > priceRange[1]) {
      return false;
    }
    
    return true;
  });

  const sortedDeals = [...filteredDeals].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.discountPrice - b.discountPrice;
      case 'price-high':
        return b.discountPrice - a.discountPrice;
      case 'discount':
        return b.discountPercentage - a.discountPercentage;
      case 'rating':
        return b.rating - a.rating;
      case 'distance':
        return (a.distance || 0) - (b.distance || 0);
      default: // relevance
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localQuery.trim()) {
      setSearchQuery(localQuery.trim());
      searchParams.set('q', localQuery.trim());
      setSearchParams(searchParams);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Search for deals, restaurants, activities..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-lg"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {/* Results Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Search Results'}
          </h1>
          <p className="text-gray-600">
            {sortedDeals.length} deal{sortedDeals.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Category Filter */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              {/* Mobile Filter Toggle */}
              <div className="lg:hidden mb-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-teal-600"
                >
                  <Filter className="h-5 w-5" />
                  <span>Filters</span>
                </button>
              </div>

              {/* Filter Content */}
              <div className={`space-y-6 ${showFilters || 'lg:block hidden'}`}>
                {/* Sort */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="discount">Highest Discount</option>
                    <option value="rating">Highest Rated</option>
                    <option value="distance">Distance</option>
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      step="10"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Distance */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Distance ({distance} miles)
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={distance}
                    onChange={(e) => setDistance(parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>1 mile</span>
                    <span>50 miles</span>
                  </div>
                </div>

                {/* Clear Filters */}
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setPriceRange([0, 500]);
                    setDistance(25);
                    setSortBy('relevance');
                  }}
                  className="w-full text-center text-teal-600 hover:text-teal-700 font-medium"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="flex-1">
            {sortedDeals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedDeals.map((deal) => (
                  <DealCard key={deal.id} deal={deal} showDistance />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Search className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {searchQuery ? 'No results found' : 'Start your search'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {searchQuery 
                    ? 'Try different keywords or adjust your filters'
                    : 'Enter a search term to find amazing deals'
                  }
                </p>
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setPriceRange([0, 500]);
                      setDistance(25);
                    }}
                    className="inline-flex items-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-colors"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;