import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, MapPin, Clock } from 'lucide-react';
import { Deal } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';

interface DealCardProps {
  deal: Deal;
  showDistance?: boolean;
}

const DealCard: React.FC<DealCardProps> = ({ deal, showDistance = false }) => {
  const { user } = useAuth();
  const { toggleFavorite } = useApp();

  const isFavorite = user?.favorites.includes(deal.id) || false;
  const isExpiringSoon = new Date(deal.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(deal.id);
  };

  return (
    <Link
      to={`/deal/${deal.id}`}
      className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200"
    >
      <div className="relative">
        <img
          src={deal.images[0]}
          alt={deal.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
            isFavorite
              ? 'bg-red-500 text-white'
              : 'bg-white/80 hover:bg-white text-gray-600'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Discount Badge */}
        <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-lg text-sm font-semibold">
          {deal.discountPercentage}% OFF
        </div>

        {/* Expiring Soon Badge */}
        {isExpiringSoon && (
          <div className="absolute bottom-3 left-3 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-medium flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            Expiring Soon
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 group-hover:text-teal-600 transition-colors mb-2 line-clamp-2">
          {deal.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {deal.description}
        </p>

        {/* Location and Distance */}
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{deal.location}</span>
          {showDistance && deal.distance && (
            <span className="ml-2">({deal.distance} miles away)</span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="ml-1 text-sm font-medium text-gray-900">{deal.rating}</span>
          </div>
          <span className="ml-2 text-sm text-gray-500">({deal.reviewCount} reviews)</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-teal-600">${deal.discountPrice}</span>
            <span className="text-sm text-gray-500 line-through">${deal.originalPrice}</span>
          </div>
          
          <div className="text-right">
            <div className="text-sm text-gray-500">Save</div>
            <div className="text-sm font-semibold text-green-600">
              ${deal.originalPrice - deal.discountPrice}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DealCard;