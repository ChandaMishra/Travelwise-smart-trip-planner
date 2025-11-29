import { useState } from 'react';
import { Utensils, Camera, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { getCurrency, formatCurrencySimple } from '../utils/currency';
import { getFoodInfo } from '../services/foodData';

interface FoodSightseeingInputProps {
  foodCostPerDay: number;
  sightseeingCost: number;
  numberOfNights: number;
  onFoodCostChange: (cost: number) => void;
  onSightseeingCostChange: (cost: number) => void;
  destination: string;
}

export default function FoodSightseeingInput({
  foodCostPerDay,
  sightseeingCost,
  numberOfNights,
  onFoodCostChange,
  onSightseeingCostChange,
  destination,
}: FoodSightseeingInputProps) {
  const [showFoodDetails, setShowFoodDetails] = useState(false);
  const totalFoodCost = foodCostPerDay * (numberOfNights + 1); // +1 for travel days
  const currency = getCurrency(destination);
  const foodInfo = getFoodInfo(destination);

  const handleQuickSelect = (type: 'street' | 'average' | 'restaurant') => {
    if (type === 'street') {
      onFoodCostChange(foodInfo.streetFoodCost);
    } else if (type === 'average') {
      onFoodCostChange(foodInfo.averageMealCost);
    } else {
      onFoodCostChange(foodInfo.restaurantCost);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Additional Costs (Optional)</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Food Cost */}
        <div className="border-2 border-gray-200 rounded-lg p-4 transform transition-all duration-200 hover:border-primary-300 hover:shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Utensils className="w-6 h-6 text-primary-600" />
              <h3 className="font-semibold text-gray-800">Food & Dining</h3>
            </div>
            <button
              onClick={() => setShowFoodDetails(!showFoodDetails)}
              className="text-primary-600 hover:text-primary-700 transition-colors"
            >
              {showFoodDetails ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
          </div>

          {/* Food Info Card */}
          {destination && (
            <div className="mb-4 p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
              <div className="flex items-start gap-3">
                {foodInfo.imageUrl && (
                  <img 
                    src={foodInfo.imageUrl} 
                    alt={destination}
                    className="w-16 h-16 rounded-lg object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800 mb-1">{foodInfo.description}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {foodInfo.popularDishes.slice(0, 3).map((dish, idx) => (
                      <span key={idx} className="text-xs bg-white px-2 py-1 rounded-full text-gray-700 border border-orange-200">
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Select Buttons */}
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => handleQuickSelect('street')}
              className="flex-1 px-3 py-2 text-xs bg-gray-100 hover:bg-primary-100 text-gray-700 rounded-lg transition-all duration-200 hover:scale-105"
            >
              Street Food
            </button>
            <button
              onClick={() => handleQuickSelect('average')}
              className="flex-1 px-3 py-2 text-xs bg-gray-100 hover:bg-primary-100 text-gray-700 rounded-lg transition-all duration-200 hover:scale-105"
            >
              Average
            </button>
            <button
              onClick={() => handleQuickSelect('restaurant')}
              className="flex-1 px-3 py-2 text-xs bg-gray-100 hover:bg-primary-100 text-gray-700 rounded-lg transition-all duration-200 hover:scale-105"
            >
              Restaurant
            </button>
          </div>

          <p className="text-sm text-gray-600 mb-3">
            Estimated cost per day
          </p>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-medium">{currency.symbol}</span>
            <input
              type="number"
              min="0"
              step={currency.code === 'INR' ? '100' : '10'}
              value={foodCostPerDay}
              onChange={(e) => onFoodCostChange(parseFloat(e.target.value) || 0)}
              className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200 hover:border-primary-300"
              placeholder="0"
            />
            <span className="text-sm text-gray-500">/day</span>
          </div>
          {foodCostPerDay > 0 && (
            <p className="text-sm text-primary-600 mt-2 font-medium animate-fadeIn">
              Total for {numberOfNights + 1} days: {formatCurrencySimple(totalFoodCost, destination)}
            </p>
          )}

          {/* Food Details */}
          {showFoodDetails && (
            <div className="mt-4 pt-4 border-t border-gray-200 animate-fadeIn">
              <h4 className="font-semibold text-gray-800 mb-2">Popular Dishes in {destination}:</h4>
              <div className="grid grid-cols-2 gap-2">
                {foodInfo.popularDishes.map((dish, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-primary-600">•</span>
                    <span>{dish}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div className="bg-blue-50 p-2 rounded">
                  <p className="text-gray-600">Street Food</p>
                  <p className="font-semibold text-primary-600">{formatCurrencySimple(foodInfo.streetFoodCost, destination)}</p>
                </div>
                <div className="bg-green-50 p-2 rounded">
                  <p className="text-gray-600">Average Meal</p>
                  <p className="font-semibold text-primary-600">{formatCurrencySimple(foodInfo.averageMealCost, destination)}</p>
                </div>
                <div className="bg-purple-50 p-2 rounded">
                  <p className="text-gray-600">Restaurant</p>
                  <p className="font-semibold text-primary-600">{formatCurrencySimple(foodInfo.restaurantCost, destination)}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sightseeing Cost */}
        <div className="border-2 border-gray-200 rounded-lg p-4 transform transition-all duration-200 hover:border-primary-300 hover:shadow-md">
          <div className="flex items-center gap-3 mb-3">
            <Camera className="w-6 h-6 text-primary-600" />
            <h3 className="font-semibold text-gray-800">Sightseeing</h3>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Total estimated cost for activities
          </p>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-medium">{currency.symbol}</span>
            <input
              type="number"
              min="0"
              step={currency.code === 'INR' ? '500' : '50'}
              value={sightseeingCost}
              onChange={(e) => onSightseeingCostChange(parseFloat(e.target.value) || 0)}
              className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200 hover:border-primary-300"
              placeholder="0"
            />
            <span className="text-sm text-gray-500">total</span>
          </div>
        </div>
      </div>
    </div>
  );
}

