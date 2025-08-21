import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const LocationModal: React.FC = () => {
  const navigate = useNavigate();
  const { currentLocation, setLocation } = useApp();
  const [tempLocation, setTempLocation] = useState(currentLocation);

  const popularCities = [
    { name: 'New York, NY', zipCode: '10001' },
    { name: 'Los Angeles, CA', zipCode: '90210' },
    { name: 'Chicago, IL', zipCode: '60601' },
    { name: 'Houston, TX', zipCode: '77001' },
    { name: 'Philadelphia, PA', zipCode: '19101' },
    { name: 'Phoenix, AZ', zipCode: '85001' },
    { name: 'San Antonio, TX', zipCode: '78201' },
    { name: 'San Diego, CA', zipCode: '92101' },
  ];

  const handleSaveLocation = () => {
    if (tempLocation.trim()) {
      setLocation(tempLocation.trim());
      navigate(-1);
    }
  };

  const handleCitySelect = (zipCode: string) => {
    setTempLocation(zipCode);
  };

  const handleClose = () => {
    navigate(-1);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Set Your Location</h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
              Enter ZIP Code
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                id="location"
                type="text"
                value={tempLocation}
                onChange={(e) => setTempLocation(e.target.value)}
                placeholder="e.g., 10001"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Popular Cities */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Popular Cities</h3>
            <div className="grid grid-cols-2 gap-2">
              {popularCities.map((city) => (
                <button
                  key={city.zipCode}
                  onClick={() => handleCitySelect(city.zipCode)}
                  className="text-left p-3 rounded-lg border border-gray-200 hover:border-teal-300 hover:bg-teal-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">{city.name}</div>
                  <div className="text-sm text-gray-500">{city.zipCode}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Current Location Button */}
          <div className="mb-6">
            <button
              onClick={() => {
                // Simulate getting current location
                const mockZipCode = '10001'; // In a real app, you'd use geolocation API
                setTempLocation(mockZipCode);
              }}
              className="w-full flex items-center justify-center space-x-2 p-3 border border-teal-300 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors"
            >
              <Search className="h-5 w-5" />
              <span>Use Current Location</span>
            </button>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <button
              onClick={handleClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveLocation}
              disabled={!tempLocation.trim()}
              className="flex-1 px-4 py-2 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-300 text-white rounded-lg transition-colors"
            >
              Save Location
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationModal;