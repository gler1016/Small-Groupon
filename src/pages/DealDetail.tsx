import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Star, MapPin, Clock, Share2, Calendar, Shield, Users } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';

const DealDetail: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { deals, reviews, addToCart, toggleFavorite, addReview } = useApp();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  const deal = deals.find(d => d.id === id);
  const dealReviews = reviews.filter(r => r.dealId === id);
  
  if (!deal) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Deal not found</h2>
          <Link to="/deals" className="text-teal-600 hover:text-teal-700">
            Browse all deals
          </Link>
        </div>
      </div>
    );
  }

  const isFavorite = user?.favorites.includes(deal.id) || false;
  const isExpiringSoon = new Date(deal.expiryDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  const handleAddToCart = () => {
    addToCart(deal.id);
    // Show success message or navigate to cart
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    addReview({
      dealId: deal.id,
      userId: user.id,
      userName: user.name,
      rating: newReview.rating,
      comment: newReview.comment,
    });

    setNewReview({ rating: 5, comment: '' });
    setShowReviewForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/deals"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Deals</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Images */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="relative">
                <img
                  src={deal.images[selectedImage]}
                  alt={deal.title}
                  className="w-full h-96 object-cover"
                />
                
                {/* Overlays */}
                <div className="absolute top-4 left-4 flex space-x-2">
                  <div className="bg-orange-500 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                    {deal.discountPercentage}% OFF
                  </div>
                  {isExpiringSoon && (
                    <div className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-medium flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      Expiring Soon
                    </div>
                  )}
                </div>

                <div className="absolute top-4 right-4 flex space-x-2">
                  <button
                    onClick={() => toggleFavorite(deal.id)}
                    className={`p-2 rounded-full transition-all ${
                      isFavorite
                        ? 'bg-red-500 text-white'
                        : 'bg-white/80 hover:bg-white text-gray-600'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
                  </button>
                  <button className="p-2 bg-white/80 hover:bg-white rounded-full text-gray-600">
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Image Thumbnails */}
              {deal.images.length > 1 && (
                <div className="p-4 flex space-x-2">
                  {deal.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                        selectedImage === index ? 'border-teal-500' : 'border-gray-200'
                      }`}
                    >
                      <img src={image} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Deal Info & Purchase */}
          <div className="space-y-6">
            {/* Purchase Card */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-baseline space-x-2 mb-4">
                <span className="text-3xl font-bold text-teal-600">${deal.discountPrice}</span>
                <span className="text-lg text-gray-500 line-through">${deal.originalPrice}</span>
              </div>
              
              <div className="text-sm text-green-600 font-semibold mb-6">
                You save ${deal.originalPrice - deal.discountPrice} ({deal.discountPercentage}%)
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors mb-4"
              >
                Add to Cart
              </button>

              <div className="text-center text-sm text-gray-600">
                <div className="flex items-center justify-center space-x-1 mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>Expires {new Date(deal.expiryDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-center space-x-1">
                  <Shield className="h-4 w-4" />
                  <span>100% Money-back guarantee</span>
                </div>
              </div>
            </div>

            {/* Vendor Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">About {deal.vendor}</h3>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{deal.location}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">{deal.rating}</span>
                  <span className="text-sm text-gray-500">({deal.reviewCount} reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deal Details */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{deal.title}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{deal.description}</p>
              
              {/* Terms */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Terms & Conditions</h3>
                <ul className="space-y-2">
                  {deal.terms.map((term, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-start">
                      <span className="text-teal-600 mr-2">•</span>
                      {term}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Reviews</h3>
                {user && (
                  <button
                    onClick={() => setShowReviewForm(true)}
                    className="text-teal-600 hover:text-teal-700 font-medium"
                  >
                    Write a Review
                  </button>
                )}
              </div>

              {/* Review Form */}
              {showReviewForm && (
                <form onSubmit={handleSubmitReview} className="mb-6 p-4 border border-gray-200 rounded-lg">
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating
                    </label>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating })}
                          className={`${
                            rating <= newReview.rating
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        >
                          <Star className="h-6 w-6" />
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Comment
                    </label>
                    <textarea
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Share your experience..."
                      required
                    />
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors"
                    >
                      Submit Review
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Review List */}
              <div className="space-y-4">
                {dealReviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-100 pb-4 last:border-b-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                        <Users className="h-4 w-4 text-teal-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{review.userName}</div>
                        <div className="flex items-center space-x-2">
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= review.rating
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-500">
                            {new Date(review.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}

                {dealReviews.length === 0 && (
                  <p className="text-gray-500 text-center py-8">
                    No reviews yet. Be the first to review this deal!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Related Deals */}
          <div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">More from {deal.vendor}</h3>
              {/* Add related deals logic here */}
              <p className="text-gray-500 text-center py-8">No other deals available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealDetail;