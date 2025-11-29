import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { getDestinationImage } from '../services/destinationImages';

interface DestinationSelectorProps {
  onSourceSelect: (source: string) => void;
  onDestinationSelect: (destination: string) => void;
  selectedSource: string;
  selectedDestination: string;
}

const popularCities = [
  // International Cities
  'New York', 'Paris', 'Tokyo', 'London', 'Dubai', 
  'Sydney', 'Singapore', 'Barcelona', 'Rome',
  'Los Angeles', 'Berlin', 'Amsterdam', 'Bangkok', 'Hong Kong',
  // Indian Cities
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata',
  'Pune', 'Ahmedabad', 'Jaipur', 'Goa', 'Shimla', 'Manali',
  'Udaipur', 'Varanasi', 'Amritsar', 'Rishikesh', 'Darjeeling', 'Ooty',
  'Mysore', 'Kochi', 'Agra', 'Nashik', 'Surat', 'Lucknow'
];

export default function DestinationSelector({ 
  onSourceSelect, 
  onDestinationSelect, 
  selectedSource,
  selectedDestination 
}: DestinationSelectorProps) {
  const [sourceQuery, setSourceQuery] = useState('');
  const [destinationQuery, setDestinationQuery] = useState('');

  const filteredSources = popularCities.filter(city =>
    city.toLowerCase().includes(sourceQuery.toLowerCase())
  );

  const filteredDestinations = popularCities.filter(city =>
    city.toLowerCase().includes(destinationQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl overflow-hidden">
      {/* Header with Image */}
      {(selectedSource || selectedDestination) && (
        <div key={`image-container-${selectedDestination || selectedSource}`} className="relative h-32 mb-6 rounded-lg overflow-hidden animate-fadeIn">
          <img 
            key={`destination-img-${selectedDestination || selectedSource}`}
            src={getDestinationImage(selectedDestination || selectedSource)} 
            alt={selectedDestination || selectedSource}
            className="w-full h-full object-cover transition-opacity duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
            onLoad={(e) => {
              (e.target as HTMLImageElement).style.opacity = '1';
            }}
            style={{ opacity: 0 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-4 left-4 text-white">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <MapPin className="w-6 h-6" />
              {selectedSource && selectedDestination 
                ? `${selectedSource} → ${selectedDestination}`
                : selectedDestination || selectedSource
              }
            </h2>
          </div>
        </div>
      )}
      
      {!(selectedSource && selectedDestination) && (
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <MapPin className="w-6 h-6 text-primary-600" />
          Plan Your Trip
        </h2>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Source Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="inline w-4 h-4 mr-1" />
            From (Source)
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Enter source city..."
              value={sourceQuery}
              onChange={(e) => setSourceQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200 hover:border-primary-300"
            />
          </div>
          {sourceQuery && (
            <div className="mt-2 max-h-40 overflow-y-auto border border-gray-200 rounded-lg bg-white shadow-md">
              {filteredSources.map((city) => (
                <button
                  key={city}
                  onClick={() => {
                    onSourceSelect(city);
                    setSourceQuery('');
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-primary-50 transition-colors ${
                    selectedSource === city ? 'bg-primary-100 font-semibold' : ''
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          )}
          {selectedSource && (
            <div className="mt-2 animate-fadeIn">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-700 font-medium shadow-sm">
                {selectedSource}
              </span>
            </div>
          )}
        </div>

        {/* Destination Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="inline w-4 h-4 mr-1" />
            To (Destination)
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Enter destination city..."
              value={destinationQuery}
              onChange={(e) => setDestinationQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200 hover:border-primary-300"
            />
          </div>
          {destinationQuery && (
            <div className="mt-2 max-h-40 overflow-y-auto border border-gray-200 rounded-lg bg-white shadow-md">
              {filteredDestinations.map((city) => (
                <button
                  key={city}
                  onClick={() => {
                    onDestinationSelect(city);
                    setDestinationQuery('');
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-primary-50 transition-colors ${
                    selectedDestination === city ? 'bg-primary-100 font-semibold' : ''
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          )}
          {selectedDestination && (
            <div className="mt-2 animate-fadeIn">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-700 font-medium shadow-sm">
                {selectedDestination}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Quick Select Buttons */}
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-3">Popular Cities:</p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {popularCities.map((city) => (
            <button
              key={city}
              onClick={() => {
                if (!selectedSource) {
                  onSourceSelect(city);
                } else if (!selectedDestination) {
                  onDestinationSelect(city);
                }
              }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                selectedSource === city || selectedDestination === city
                  ? 'bg-primary-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-700 hover:shadow-md'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

