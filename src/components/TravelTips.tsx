import { useState } from 'react';
import { MapPin, Calendar, Cloud, DollarSign, Globe, Lightbulb, X } from 'lucide-react';
import { getDestinationInfo } from '../services/travelTips';
import { isIndianCity } from '../utils/currency';

interface TravelTipsProps {
  destination: string;
}

export default function TravelTips({ destination }: TravelTipsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isIndian = isIndianCity(destination);
  const info = getDestinationInfo(destination, isIndian);

  if (!destination) return null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-50 flex items-center gap-2"
        title="Travel Tips & Info"
      >
        <Lightbulb className="w-5 h-5" />
        <span className="hidden md:inline font-semibold">Travel Tips</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-fadeIn">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-primary-500 to-primary-700 text-white">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <MapPin className="w-6 h-6" />
                Travel Guide: {destination}
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {/* Quick Info Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <Calendar className="w-5 h-5 text-blue-600 mb-2" />
                  <p className="text-xs text-gray-600 mb-1">Best Time</p>
                  <p className="font-semibold text-gray-800">{info.bestTimeToVisit}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <Cloud className="w-5 h-5 text-green-600 mb-2" />
                  <p className="text-xs text-gray-600 mb-1">Weather</p>
                  <p className="font-semibold text-gray-800">{info.weather}</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                  <DollarSign className="w-5 h-5 text-yellow-600 mb-2" />
                  <p className="text-xs text-gray-600 mb-1">Currency</p>
                  <p className="font-semibold text-gray-800">{info.currency}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <Globe className="w-5 h-5 text-purple-600 mb-2" />
                  <p className="text-xs text-gray-600 mb-1">Language</p>
                  <p className="font-semibold text-gray-800">{info.language}</p>
                </div>
              </div>

              {/* Travel Tips */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  Travel Tips
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {info.tips.map((tip, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{tip.icon}</span>
                        <div>
                          <h4 className="font-semibold text-gray-800 mb-1">{tip.title}</h4>
                          <p className="text-sm text-gray-600">{tip.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Attractions */}
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary-600" />
                  Top Attractions
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {info.attractions.map((attraction, index) => (
                    <div key={index} className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-3 border border-primary-200 text-center">
                      <p className="font-medium text-gray-800 text-sm">{attraction}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

