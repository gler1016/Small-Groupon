import React, { useState } from 'react';
import { Plus, Edit, Trash2, Eye, TrendingUp, DollarSign, Users, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { Deal } from '../types';

const VendorDashboard: React.FC = () => {
  const { user } = useAuth();
  const { deals, createDeal, updateDeal, deleteDeal } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [showDealForm, setShowDealForm] = useState(false);
  const [editingDeal, setEditingDeal] = useState<Deal | null>(null);
  const [dealFormData, setDealFormData] = useState({
    title: '',
    description: '',
    originalPrice: 0,
    discountPrice: 0,
    category: 'Food & Dining',
    location: '',
    zipCode: '',
    images: [''],
    terms: [''],
    expiryDate: '',
  });

  if (!user || user.role !== 'vendor') {
    return <div>Access denied. Vendor account required.</div>;
  }

  const vendorDeals = deals.filter(deal => deal.vendorId === user.id);
  const totalRevenue = vendorDeals.reduce((sum, deal) => sum + deal.discountPrice, 0);
  
  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'deals', label: 'My Deals', icon: Eye },
    { id: 'create', label: 'Create Deal', icon: Plus },
  ];

  const handleDealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const dealData = {
      ...dealFormData,
      vendor: user.name,
      vendorId: user.id,
      discountPercentage: Math.round(((dealFormData.originalPrice - dealFormData.discountPrice) / dealFormData.originalPrice) * 100),
      rating: 4.5,
      reviewCount: 0,
      purchased: false,
      featured: false,
    };

    if (editingDeal) {
      updateDeal(editingDeal.id, dealData);
    } else {
      createDeal(dealData);
    }

    setShowDealForm(false);
    setEditingDeal(null);
    setDealFormData({
      title: '',
      description: '',
      originalPrice: 0,
      discountPrice: 0,
      category: 'Food & Dining',
      location: '',
      zipCode: '',
      images: [''],
      terms: [''],
      expiryDate: '',
    });
  };

  const handleEditDeal = (deal: Deal) => {
    setEditingDeal(deal);
    setDealFormData({
      title: deal.title,
      description: deal.description,
      originalPrice: deal.originalPrice,
      discountPrice: deal.discountPrice,
      category: deal.category,
      location: deal.location,
      zipCode: deal.zipCode,
      images: deal.images,
      terms: deal.terms,
      expiryDate: deal.expiryDate,
    });
    setShowDealForm(true);
    setActiveTab('create');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Vendor Overview</h2>
              <p className="text-gray-600">Track your deals performance and revenue</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Eye className="h-6 w-6 text-teal-600" />
                  </div>
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">{vendorDeals.length}</div>
                    <div className="text-sm text-gray-600">Active Deals</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">${totalRevenue}</div>
                    <div className="text-sm text-gray-600">Total Revenue</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">0</div>
                    <div className="text-sm text-gray-600">Customers</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">4.5</div>
                    <div className="text-sm text-gray-600">Avg Rating</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Deals */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Deals</h3>
              {vendorDeals.length > 0 ? (
                <div className="space-y-4">
                  {vendorDeals.slice(0, 5).map((deal) => (
                    <div key={deal.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img
                          src={deal.images[0]}
                          alt={deal.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <h4 className="font-medium text-gray-900">{deal.title}</h4>
                          <p className="text-sm text-gray-600">${deal.discountPrice} • {deal.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{deal.discountPercentage}% OFF</div>
                        <div className="text-sm text-gray-600">Expires {new Date(deal.expiryDate).toLocaleDateString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No deals created yet</p>
              )}
            </div>
          </div>
        );

      case 'deals':
        return (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">My Deals</h2>
                <p className="text-gray-600">Manage your active deals</p>
              </div>
              <button
                onClick={() => {
                  setShowDealForm(true);
                  setActiveTab('create');
                }}
                className="inline-flex items-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-colors"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Deal
              </button>
            </div>

            {vendorDeals.length > 0 ? (
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Deal
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Category
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Price
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Discount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Expires
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {vendorDeals.map((deal) => (
                        <tr key={deal.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <img
                                src={deal.images[0]}
                                alt={deal.title}
                                className="w-10 h-10 object-cover rounded-lg"
                              />
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{deal.title}</div>
                                <div className="text-sm text-gray-500">{deal.location}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {deal.category}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ${deal.discountPrice}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              {deal.discountPercentage}% OFF
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {new Date(deal.expiryDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end space-x-2">
                              <button
                                onClick={() => handleEditDeal(deal)}
                                className="text-teal-600 hover:text-teal-700"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => deleteDeal(deal.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-xl shadow-sm">
                <Eye className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No deals yet</h3>
                <p className="text-gray-600 mb-4">Create your first deal to start attracting customers!</p>
                <button
                  onClick={() => {
                    setShowDealForm(true);
                    setActiveTab('create');
                  }}
                  className="inline-flex items-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition-colors"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Deal
                </button>
              </div>
            )}
          </div>
        );

      case 'create':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {editingDeal ? 'Edit Deal' : 'Create New Deal'}
              </h2>
              <p className="text-gray-600">
                {editingDeal ? 'Update your deal information' : 'Add a new deal to attract customers'}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <form onSubmit={handleDealSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Deal Title
                  </label>
                  <input
                    type="text"
                    value={dealFormData.title}
                    onChange={(e) => setDealFormData({ ...dealFormData, title: e.target.value })}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="e.g., Spa Day Package at Luxury Resort"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={dealFormData.description}
                    onChange={(e) => setDealFormData({ ...dealFormData, description: e.target.value })}
                    required
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Describe what's included in this deal..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Original Price
                    </label>
                    <input
                      type="number"
                      value={dealFormData.originalPrice}
                      onChange={(e) => setDealFormData({ ...dealFormData, originalPrice: parseFloat(e.target.value) })}
                      required
                      min="0"
                      step="0.01"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Deal Price
                    </label>
                    <input
                      type="number"
                      value={dealFormData.discountPrice}
                      onChange={(e) => setDealFormData({ ...dealFormData, discountPrice: parseFloat(e.target.value) })}
                      required
                      min="0"
                      step="0.01"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={dealFormData.category}
                      onChange={(e) => setDealFormData({ ...dealFormData, category: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    >
                      <option value="Food & Dining">Food & Dining</option>
                      <option value="Health & Beauty">Health & Beauty</option>
                      <option value="Activities">Activities</option>
                      <option value="Travel">Travel</option>
                      <option value="Shopping">Shopping</option>
                      <option value="Services">Services</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="date"
                      value={dealFormData.expiryDate}
                      onChange={(e) => setDealFormData({ ...dealFormData, expiryDate: e.target.value })}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={dealFormData.location}
                      onChange={(e) => setDealFormData({ ...dealFormData, location: e.target.value })}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="e.g., New York, NY"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      value={dealFormData.zipCode}
                      onChange={(e) => setDealFormData({ ...dealFormData, zipCode: e.target.value })}
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="e.g., 10001"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={dealFormData.images[0]}
                    onChange={(e) => setDealFormData({ ...dealFormData, images: [e.target.value] })}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Terms & Conditions
                  </label>
                  <textarea
                    value={dealFormData.terms[0]}
                    onChange={(e) => setDealFormData({ ...dealFormData, terms: [e.target.value] })}
                    required
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Enter terms and conditions, one per line"
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowDealForm(false);
                      setEditingDeal(null);
                      setActiveTab('deals');
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors"
                  >
                    {editingDeal ? 'Update Deal' : 'Create Deal'}
                  </button>
                </div>
              </form>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Vendor Dashboard</h1>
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

export default VendorDashboard;