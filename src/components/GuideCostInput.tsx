import { useState } from 'react';
import { User, Languages, Info, Users } from 'lucide-react';
import { getCurrency, formatCurrencySimple, isIndianCity } from '../utils/currency';
import { getGuideInfo } from '../services/guideData';

interface GuideCostInputProps {
  guideCostPerDay: number;
  translationServiceCost: number;
  numberOfNights: number;
  onGuideCostChange: (cost: number) => void;
  onTranslationCostChange: (cost: number) => void;
  destination: string;
}

export default function GuideCostInput({
  guideCostPerDay,
  translationServiceCost,
  numberOfNights,
  onGuideCostChange,
  onTranslationCostChange,
  destination,
}: GuideCostInputProps) {
  const [showGuideDetails, setShowGuideDetails] = useState(false);
  const currency = getCurrency(destination);
  const isIndian = isIndianCity(destination);
  const guideInfo = getGuideInfo(destination, isIndian);
  const totalGuideCost = guideCostPerDay * numberOfNights;
  const totalTranslationCost = translationServiceCost * numberOfNights;

  const handleQuickSelect = (type: 'basic' | 'premium' | 'private') => {
    if (type === 'basic') {
      onGuideCostChange(guideInfo.basicGuide);
    } else if (type === 'premium') {
      onGuideCostChange(guideInfo.premiumGuide);
    } else {
      onGuideCostChange(guideInfo.privateGuide);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Users className="w-6 h-6 text-primary-600" />
          Guide & Translation Services
        </h2>
        <button
          onClick={() => setShowGuideDetails(!showGuideDetails)}
          className="text-primary-600 hover:text-primary-700 transition-colors"
        >
          {showGuideDetails ? <Info className="w-5 h-5" /> : <Info className="w-5 h-5" />}
        </button>
      </div>

      {/* Guide Info Card */}
      {destination && (
        <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
          <p className="text-sm text-gray-700 mb-2">{guideInfo.description}</p>
          {isIndian && (
            <p className="text-xs text-gray-600 italic">
              💡 Especially helpful for foreign tourists visiting India
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Guide Cost */}
        <div className="border-2 border-gray-200 rounded-lg p-4 transform transition-all duration-200 hover:border-primary-300 hover:shadow-md">
          <div className="flex items-center gap-3 mb-3">
            <User className="w-6 h-6 text-primary-600" />
            <h3 className="font-semibold text-gray-800">Local Guide</h3>
          </div>

          {/* Quick Select Buttons */}
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => handleQuickSelect('basic')}
              className="flex-1 px-2 py-1 text-xs bg-gray-100 hover:bg-primary-100 text-gray-700 rounded transition-all duration-200 hover:scale-105"
            >
              Basic
            </button>
            <button
              onClick={() => handleQuickSelect('premium')}
              className="flex-1 px-2 py-1 text-xs bg-gray-100 hover:bg-primary-100 text-gray-700 rounded transition-all duration-200 hover:scale-105"
            >
              Premium
            </button>
            <button
              onClick={() => handleQuickSelect('private')}
              className="flex-1 px-2 py-1 text-xs bg-gray-100 hover:bg-primary-100 text-gray-700 rounded transition-all duration-200 hover:scale-105"
            >
              Private
            </button>
          </div>

          <p className="text-sm text-gray-600 mb-3">Cost per day</p>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-medium">{currency.symbol}</span>
            <input
              type="number"
              min="0"
              step={currency.code === 'INR' ? '500' : '10'}
              value={guideCostPerDay}
              onChange={(e) => onGuideCostChange(parseFloat(e.target.value) || 0)}
              className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200 hover:border-primary-300"
              placeholder="0"
            />
            <span className="text-sm text-gray-500">/day</span>
          </div>
          {guideCostPerDay > 0 && (
            <p className="text-sm text-primary-600 mt-2 font-medium animate-fadeIn">
              Total for {numberOfNights} days: {formatCurrencySimple(totalGuideCost, destination)}
            </p>
          )}

          {showGuideDetails && (
            <div className="mt-3 pt-3 border-t border-gray-200 animate-fadeIn">
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="bg-blue-50 p-2 rounded">
                  <p className="text-gray-600 font-medium">Basic</p>
                  <p className="font-semibold text-primary-600">{formatCurrencySimple(guideInfo.basicGuide, destination)}</p>
                </div>
                <div className="bg-green-50 p-2 rounded">
                  <p className="text-gray-600 font-medium">Premium</p>
                  <p className="font-semibold text-primary-600">{formatCurrencySimple(guideInfo.premiumGuide, destination)}</p>
                </div>
                <div className="bg-purple-50 p-2 rounded">
                  <p className="text-gray-600 font-medium">Private</p>
                  <p className="font-semibold text-primary-600">{formatCurrencySimple(guideInfo.privateGuide, destination)}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Translation Service */}
        <div className="border-2 border-gray-200 rounded-lg p-4 transform transition-all duration-200 hover:border-primary-300 hover:shadow-md">
          <div className="flex items-center gap-3 mb-3">
            <Languages className="w-6 h-6 text-primary-600" />
            <h3 className="font-semibold text-gray-800">Translation Service</h3>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Interpreter/translator for language assistance
          </p>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-medium">{currency.symbol}</span>
            <input
              type="number"
              min="0"
              step={currency.code === 'INR' ? '500' : '10'}
              value={translationServiceCost}
              onChange={(e) => onTranslationCostChange(parseFloat(e.target.value) || 0)}
              className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200 hover:border-primary-300"
              placeholder="0"
            />
            <span className="text-sm text-gray-500">/day</span>
          </div>
          {translationServiceCost > 0 && (
            <p className="text-sm text-primary-600 mt-2 font-medium animate-fadeIn">
              Total for {numberOfNights} days: {formatCurrencySimple(totalTranslationCost, destination)}
            </p>
          )}
          {showGuideDetails && (
            <div className="mt-3 pt-3 border-t border-gray-200 animate-fadeIn">
              <p className="text-xs text-gray-600">
                Standard rate: {formatCurrencySimple(guideInfo.translationService, destination)}/day
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

