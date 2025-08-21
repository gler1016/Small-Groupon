import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heart, ShoppingBag, User, Settings, Star, Calendar, MapPin } from 'lucide-react';
import DealCard from '../components/Common/DealCard';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';

const UserDashboard: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { user, updateUser } = useAuth();
  const { deals } = useApp();
  
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'purchased');
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    zipCode: user?.zipCode || '',
  });

  if (!user) {
    return <div>Please log in to access your dashboard.</div>;
  }

  const purchasedDeals = deals.filter(deal => user.purchasedDeals.includes(deal.id));
  const favoriteDeals = deals.filter(deal => user.favorites.includes(deal.id));

  const tabs = [
    { id: 'purchased', label: 'Purchased Deals', icon: ShoppingBag, count: purchasedDeals.length },
    { id: 'favorites', label: 'Favorites', icon: Heart, count: favoriteDeals.length },
    { id: 'profile', label: 'Profile Settings', icon: User },
  ];

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(profileData);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'purchased':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Purchased Deals</h2>
              <p className="text-gray-600">
                You have purchased {purchasedDeals.length} deal{purchasedDeals.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            {purchasedDeals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {purchasedDeals.map((deal) => (
                  <div key={deal.id} className="relative">
                    <DealCard deal={deal} />
                    <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-medium">
                      Purchased
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <ShoppingBag className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No purchased deals yet</h3>
                <p className="text-gray-600 mb-4">Start exploring amazing deals in your area!</p>
                <a
                  href="/deals"
                  className="inline-flex items-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-colors"
                >
                  Browse Deals
                </a>
              </div>
            )}
          </div>
        );

      case 'favorites':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Favorite Deals</h2>
              <p className="text-gray-600">
                You have {favoriteDeals.length} favorite deal{favoriteDeals.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            {favoriteDeals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteDeals.map((deal) => (
                  <DealCard key={deal.id} deal={deal} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <Heart className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No favorite deals yet</h3>
                <p className="text-gray-600 mb-4">Heart the deals you love to save them here!</p>
                <a
                  href="/deals"
                  className="inline-flex items-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-colors"
                >
                  Browse Deals
                </a>
              </div>
            )}
          </div>
        );

      case 'profile':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Profile Settings</h2>
              <p className="text-gray-600">Manage your account information and preferences</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <form onSubmit={handleProfileUpdate} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    value={profileData.zipCode}
                    onChange={(e) => setProfileData({ ...profileData, zipCode: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Enter your ZIP code"
                  />
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    Member since {new Date(user.joinDate).toLocaleDateString()}
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>

            {/* Account Stats */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <ShoppingBag className="mx-auto h-8 w-8 text-teal-600 mb-2" />
                <div className="text-2xl font-bold text-gray-900">{purchasedDeals.length}</div>
                <div className="text-sm text-gray-600">Deals Purchased</div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <Heart className="mx-auto h-8 w-8 text-red-500 mb-2" />
                <div className="text-2xl font-bold text-gray-900">{favoriteDeals.length}</div>
                <div className="text-sm text-gray-600">Favorites</div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 text-center">
                <Star className="mx-auto h-8 w-8 text-yellow-500 mb-2" />
                <div className="text-2xl font-bold text-gray-900">$0</div>
                <div className="text-sm text-gray-600">Total Savings</div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user.name}!</p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                      isActive
                        ? 'border-teal-500 text-teal-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon
                      className={`mr-2 h-5 w-5 ${
                        isActive ? 'text-teal-500' : 'text-gray-400 group-hover:text-gray-500'
                      }`}
                    />
                    {tab.label}
                    {tab.count !== undefined && (
                      <span
                        className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
                          isActive
                            ? 'bg-teal-100 text-teal-600'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default UserDashboard;