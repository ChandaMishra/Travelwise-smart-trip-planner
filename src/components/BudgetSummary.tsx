import { BudgetBreakdown } from '../types';
import { Calculator, DollarSign, TrendingUp, Utensils, Camera, User, Languages } from 'lucide-react';
import { formatCurrencySimple } from '../utils/currency';

interface BudgetSummaryProps {
  budget: BudgetBreakdown;
  source: string;
  destination: string;
  hasSelection: boolean;
}

export default function BudgetSummary({ budget, source, destination, hasSelection }: BudgetSummaryProps) {
  if (!hasSelection) {
    return (
      <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <Calculator className="w-8 h-8" />
          <h2 className="text-2xl font-bold">Budget Summary</h2>
        </div>
        <p className="text-primary-100">Select source, destination and options to see your budget breakdown</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl shadow-lg p-8 text-white transform transition-all duration-300 hover:shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="w-8 h-8 animate-pulse-slow" />
        <h2 className="text-2xl font-bold">Budget Summary</h2>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-4 transform transition-all duration-200 hover:bg-white/15">
        <p className="text-primary-100 mb-1">Route</p>
        <p className="text-xl font-bold">{source} → {destination}</p>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-4 transform transition-all duration-200 hover:bg-white/15">
          <div className="flex items-center gap-3">
            <DollarSign className="w-5 h-5" />
            <span className="text-primary-100">Transportation</span>
          </div>
          <span className="text-xl font-bold">{formatCurrencySimple(budget.transportationCost, destination)}</span>
        </div>

        <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-4 transform transition-all duration-200 hover:bg-white/15">
          <div className="flex items-center gap-3">
            <DollarSign className="w-5 h-5" />
            <span className="text-primary-100">Accommodation</span>
          </div>
          <span className="text-xl font-bold">{formatCurrencySimple(budget.accommodationCost, destination)}</span>
        </div>

        {budget.foodCost > 0 && (
          <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-4 transform transition-all duration-200 hover:bg-white/15 animate-fadeIn">
            <div className="flex items-center gap-3">
              <Utensils className="w-5 h-5" />
              <span className="text-primary-100">Food & Dining</span>
            </div>
            <span className="text-xl font-bold">{formatCurrencySimple(budget.foodCost, destination)}</span>
          </div>
        )}

        {budget.sightseeingCost > 0 && (
          <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-4 transform transition-all duration-200 hover:bg-white/15 animate-fadeIn">
            <div className="flex items-center gap-3">
              <Camera className="w-5 h-5" />
              <span className="text-primary-100">Sightseeing</span>
            </div>
            <span className="text-xl font-bold">{formatCurrencySimple(budget.sightseeingCost, destination)}</span>
          </div>
        )}

        {budget.guideCost > 0 && (
          <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-4 transform transition-all duration-200 hover:bg-white/15 animate-fadeIn">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5" />
              <span className="text-primary-100">Guide Services</span>
            </div>
            <span className="text-xl font-bold">{formatCurrencySimple(budget.guideCost, destination)}</span>
          </div>
        )}

        {budget.translationCost > 0 && (
          <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-lg p-4 transform transition-all duration-200 hover:bg-white/15 animate-fadeIn">
            <div className="flex items-center gap-3">
              <Languages className="w-5 h-5" />
              <span className="text-primary-100">Translation</span>
            </div>
            <span className="text-xl font-bold">{formatCurrencySimple(budget.translationCost, destination)}</span>
          </div>
        )}
      </div>

      <div className="border-t border-white/20 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6" />
            <span className="text-xl font-semibold">Total Budget</span>
          </div>
          <span className="text-4xl font-bold">{formatCurrencySimple(budget.totalCost, destination)}</span>
        </div>
      </div>
    </div>
  );
}

