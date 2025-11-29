import { useState } from 'react';
import { Accommodation } from '../types';
import { Star, MapPin, Wifi, Car, Utensils, Waves } from 'lucide-react';
import { formatCurrencySimple, isIndianCity } from '../utils/currency';

interface AccommodationOptionsProps {
  accommodations: Accommodation[];
  selectedAccommodation: Accommodation | null;
  onSelect: (accommodation: Accommodation) => void;
  numberOfNights: number;
  onNightsChange: (nights: number) => void;
  destination: string;
}

const amenityIcons: Record<string, any> = {
  'WiFi': Wifi,
  'Parking': Car,
  'Restaurant': Utensils,
  'Pool': Waves,
};

export default function AccommodationOptions({
  accommodations,
  selectedAccommodation,
  onSelect,
  numberOfNights,
  onNightsChange,
  destination,
}: AccommodationOptionsProps) {
  const isIndian = isIndianCity(destination);
  const priceRanges = isIndian
    ? [
        { label: 'Budget', max: 3000 },
        { label: 'Mid-range', min: 3000, max: 8000 },
        { label: 'Luxury', min: 8000 },
      ]
    : [
        { label: 'Budget', max: 50 },
        { label: 'Mid-range', min: 50, max: 100 },
        { label: 'Luxury', min: 100 },
      ];

  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(null);

  const filteredAccommodations = selectedPriceRange
    ? accommodations.filter(acc => {
        const range = priceRanges.find(r => r.label === selectedPriceRange);
        if (!range) return true;
        if (range.min && range.max) {
          return acc.pricePerNight >= range.min && acc.pricePerNight < range.max;
        }
        if (range.max) {
          return acc.pricePerNight < range.max;
        }
        if (range.min) {
          return acc.pricePerNight >= range.min;
        }
        return true;
      })
    : accommodations;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">Find Your Stay</h2>
        
        <div className="flex items-center gap-4">
          <label className="text-gray-700 font-medium">Number of Nights:</label>
          <input
            type="number"
            min="1"
            value={numberOfNights}
            onChange={(e) => onNightsChange(parseInt(e.target.value) || 1)}
            className="w-20 px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200 hover:border-primary-300"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setSelectedPriceRange(null)}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 ${
            selectedPriceRange === null
              ? 'bg-primary-600 text-white shadow-md scale-105'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
          }`}
        >
          All
        </button>
        {priceRanges.map((range) => (
          <button
            key={range.label}
            onClick={() => setSelectedPriceRange(range.label)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 ${
              selectedPriceRange === range.label
                ? 'bg-primary-600 text-white shadow-md scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAccommodations.map((accommodation, index) => {
          const isSelected = selectedAccommodation?.id === accommodation.id;
          
          // Hotel type images
          const hotelImages: Record<string, string> = {
            hotel: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop',
            hostel: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=250&fit=crop',
            resort: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=250&fit=crop',
            lodge: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=250&fit=crop',
            apartment: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=250&fit=crop',
          };
          
          return (
            <button
              key={accommodation.id}
              onClick={() => onSelect(accommodation)}
              className={`relative overflow-hidden rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-105 animate-slideIn ${
                isSelected
                  ? 'border-primary-600 bg-primary-50 shadow-lg scale-105 ring-2 ring-primary-200'
                  : 'border-gray-200 hover:border-primary-300 hover:shadow-md'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Hotel Image */}
              <div className="relative h-40 overflow-hidden">
                <img 
                  src={hotelImages[accommodation.type] || hotelImages.hotel}
                  alt={accommodation.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-semibold text-gray-800">{accommodation.rating}</span>
                </div>
                <div className="absolute bottom-2 left-2 text-white">
                  <p className="text-xs uppercase tracking-wide font-semibold">{accommodation.type}</p>
                </div>
              </div>
              
              <div className="p-4">
                <div className="mb-3">
                  <h3 className="font-bold text-lg text-gray-800 mb-1">{accommodation.name}</h3>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <MapPin className="w-4 h-4" />
                    {accommodation.distance}
                  </div>
                </div>

              <div className="flex flex-wrap gap-2 mb-3">
                {accommodation.amenities.slice(0, 3).map((amenity) => {
                  const Icon = amenityIcons[amenity];
                  return (
                    <div
                      key={amenity}
                      className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded"
                    >
                      {Icon && <Icon className="w-3 h-3" />}
                      {amenity}
                    </div>
                  );
                })}
                {accommodation.amenities.length > 3 && (
                  <div className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                    +{accommodation.amenities.length - 3} more
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-1">Per Night</p>
                <p className="text-2xl font-bold text-primary-600">
                  {formatCurrencySimple(accommodation.pricePerNight, destination)}
                </p>
                {numberOfNights > 0 && (
                  <p className="text-sm text-gray-500 mt-1">
                    Total: {formatCurrencySimple(accommodation.pricePerNight * numberOfNights, destination)}
                  </p>
                )}
              </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

