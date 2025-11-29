import { TransportationOption } from '../types';
import { Plane, Train, Bus, Car, Clock, Star } from 'lucide-react';
import { formatCurrencySimple } from '../utils/currency';

interface TransportationOptionsProps {
  options: TransportationOption[];
  selectedOption: TransportationOption | null;
  onSelect: (option: TransportationOption) => void;
  destination: string;
}

const modeIcons: Record<string, typeof Plane> = {
  flight: Plane,
  train: Train,
  bus: Bus,
  car: Car,
  taxi: Car, // Using Car icon for taxi
  bike: Car, // Using Car icon for bike
};

export default function TransportationOptions({ 
  options, 
  selectedOption, 
  onSelect,
  destination
}: TransportationOptionsProps) {
  const transportImages: Record<string, string> = {
    flight: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=200&fit=crop',
    train: 'https://images.unsplash.com/photo-1555993536-7e0b38f4b3e3?w=400&h=200&fit=crop',
    bus: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=200&fit=crop',
    car: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=200&fit=crop',
    taxi: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=200&fit=crop',
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Choose Your Transportation</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {options.map((option, index) => {
          const Icon = modeIcons[option.mode];
          const isSelected = selectedOption?.id === option.id;
          const imageUrl = transportImages[option.mode] || transportImages.car;
          
          return (
            <button
              key={option.id}
              onClick={() => onSelect(option)}
              className={`relative overflow-hidden p-0 rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-105 animate-slideIn ${
                isSelected
                  ? 'border-primary-600 bg-primary-50 shadow-lg scale-105 ring-2 ring-primary-200'
                  : 'border-gray-200 hover:border-primary-300 hover:shadow-md'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Background Image */}
              <div className="relative h-24 overflow-hidden">
                <img 
                  src={imageUrl}
                  alt={option.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute top-2 right-2 text-2xl">{option.icon}</div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-800">{option.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{option.duration}</span>
                    </div>
                  </div>
                  <Icon className={`w-6 h-6 transition-colors duration-200 ${isSelected ? 'text-primary-600' : 'text-gray-400'}`} />
                </div>
              
                <div className="space-y-2 mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Price:</span>
                    <p className="text-2xl font-bold text-primary-600">
                      {formatCurrencySimple(option.cost, destination)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm text-gray-600">Convenience:</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-semibold text-gray-700">
                        {option.convenienceScore}/10
                      </span>
                      <div className="flex gap-0.5">
                        {[...Array(10)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                              i < option.convenienceScore
                                ? 'bg-yellow-400'
                                : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

