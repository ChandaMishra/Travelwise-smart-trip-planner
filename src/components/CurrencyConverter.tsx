import { useState, useEffect } from 'react';
import { DollarSign } from 'lucide-react';
import { getCurrency } from '../utils/currency';

interface CurrencyConverterProps {
  destination: string;
}

export default function CurrencyConverter({ destination }: CurrencyConverterProps) {
  const destCurrency = getCurrency(destination);
  const [amount, setAmount] = useState<number>(100);
  const [fromCurrency, setFromCurrency] = useState<string>(destCurrency.code === 'INR' ? 'USD' : 'INR');
  const [toCurrency, setToCurrency] = useState<string>(destCurrency.code);
  
  const exchangeRates: Record<string, number> = {
    USD: 1,
    INR: 83,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 149,
  };

  const convertedAmount = amount * (exchangeRates[toCurrency] / exchangeRates[fromCurrency]);

  // Update currencies when destination changes
  useEffect(() => {
    if (destCurrency.code === 'INR') {
      setToCurrency('INR');
      setFromCurrency('USD');
    } else {
      setToCurrency('USD');
      setFromCurrency('INR');
    }
  }, [destination, destCurrency.code]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <DollarSign className="w-6 h-6 text-primary-600" />
        Currency Converter
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            >
              <option value="USD">USD ($)</option>
              <option value="INR">INR (₹)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="JPY">JPY (¥)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            >
              <option value="USD">USD ($)</option>
              <option value="INR">INR (₹)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="JPY">JPY (¥)</option>
            </select>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg p-4 border border-primary-200">
          <div className="flex items-center justify-between">
            <span className="text-gray-600 font-medium">Converted Amount:</span>
            <span className="text-2xl font-bold text-primary-600">
              {toCurrency === 'USD' && '$'}
              {toCurrency === 'INR' && '₹'}
              {toCurrency === 'EUR' && '€'}
              {toCurrency === 'GBP' && '£'}
              {toCurrency === 'JPY' && '¥'}
              {convertedAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

