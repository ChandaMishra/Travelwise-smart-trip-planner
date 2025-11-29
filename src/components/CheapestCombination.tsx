import { useState } from 'react';
import { TransportationOption, Accommodation, CheapestCombination } from '../types';
import { Sparkles, Plane, Hotel } from 'lucide-react';
import { formatCurrencySimple } from '../utils/currency';

interface CheapestCombinationProps {
  transportationOptions: TransportationOption[];
  accommodations: Accommodation[];
  numberOfNights: number;
  onSelectCombination: (transportation: TransportationOption, accommodation: Accommodation) => void;
  destination: string;
}

export default function CheapestCombinationComponent({
  transportationOptions,
  accommodations,
  numberOfNights,
  onSelectCombination,
  destination,
}: CheapestCombinationProps) {
  const [showDetails, setShowDetails] = useState(false);

  // Calculate cheapest combination
  const calculateCheapest = (): CheapestCombination | null => {
    if (transportationOptions.length === 0 || accommodations.length === 0) {
      return null;
    }

    let cheapest: CheapestCombination | null = null;
    let minCost = Infinity;

    transportationOptions.forEach((transport) => {
      accommodations.forEach((accommodation) => {
        const totalCost = transport.cost + (accommodation.pricePerNight * numberOfNights);
        if (totalCost < minCost) {
          minCost = totalCost;
          cheapest = {
            transportation: transport,
            accommodation,
            totalCost,
          };
        }
      });
    });

    return cheapest;
  };

  const cheapestCombination = calculateCheapest();

  if (!cheapestCombination) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-yellow-600" />
          <h2 className="text-xl font-bold text-gray-800">💰 Cheapest Trip Combination</h2>
        </div>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          {showDetails ? 'Hide' : 'Show'} Details
        </button>
      </div>

      <div className="bg-white rounded-lg p-4 mb-4 transform transition-all duration-200 hover:shadow-md">
        <div className="flex items-center justify-between mb-3">
          <span className="text-gray-600 font-medium">Total Cost:</span>
          <span className="text-3xl font-bold text-green-600">
            {formatCurrencySimple(cheapestCombination.totalCost, destination)}
          </span>
        </div>
      </div>

      {showDetails && (
        <div className="space-y-3 animate-fadeIn">
          <div className="bg-white rounded-lg p-4 transform transition-all duration-200 hover:shadow-md">
            <div className="flex items-center gap-2 mb-2">
              <Plane className="w-5 h-5 text-primary-600" />
              <span className="font-semibold text-gray-700">Transportation:</span>
            </div>
            <p className="text-gray-800 font-medium">
              {cheapestCombination.transportation.name} - {formatCurrencySimple(cheapestCombination.transportation.cost, destination)}
            </p>
            <p className="text-sm text-gray-500">
              Duration: {cheapestCombination.transportation.duration} | 
              Convenience: {cheapestCombination.transportation.convenienceScore}/10
            </p>
          </div>

          <div className="bg-white rounded-lg p-4 transform transition-all duration-200 hover:shadow-md">
            <div className="flex items-center gap-2 mb-2">
              <Hotel className="w-5 h-5 text-primary-600" />
              <span className="font-semibold text-gray-700">Accommodation:</span>
            </div>
            <p className="text-gray-800 font-medium">
              {cheapestCombination.accommodation.name} - {formatCurrencySimple(cheapestCombination.accommodation.pricePerNight, destination)}/night
            </p>
            <p className="text-sm text-gray-500">
              {numberOfNights} nights × {formatCurrencySimple(cheapestCombination.accommodation.pricePerNight, destination)} = 
              {formatCurrencySimple(cheapestCombination.accommodation.pricePerNight * numberOfNights, destination)}
            </p>
          </div>
        </div>
      )}

      <button
        onClick={() => onSelectCombination(
          cheapestCombination.transportation,
          cheapestCombination.accommodation
        )}
        className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md"
      >
        Apply This Combination
      </button>
    </div>
  );
}

