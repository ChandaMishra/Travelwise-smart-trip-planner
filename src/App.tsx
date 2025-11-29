import { useState, useMemo } from 'react';
import { TripPlan, BudgetBreakdown, TransportationOption, Accommodation } from './types';
import { getTransportationOptions, getAccommodations } from './services/mockData';
import DestinationSelector from './components/DestinationSelector';
import TransportationOptions from './components/TransportationOptions';
import AccommodationOptions from './components/AccommodationOptions';
import BudgetSummary from './components/BudgetSummary';
import FoodSightseeingInput from './components/FoodSightseeingInput';
import GuideCostInput from './components/GuideCostInput';
import CheapestCombinationComponent from './components/CheapestCombination';
import SaveTripButton from './components/SaveTripButton';
import SavedTrips from './components/SavedTrips';
import TravelTips from './components/TravelTips';
import CurrencyConverter from './components/CurrencyConverter';
import TravelChecklist from './components/TravelChecklist';

function App() {
  const [tripPlan, setTripPlan] = useState<TripPlan>({
    source: '',
    destination: '',
    transportation: null,
    accommodation: null,
    numberOfNights: 1,
    foodCostPerDay: 0,
    sightseeingCost: 0,
    guideCostPerDay: 0,
    translationServiceCost: 0,
  });

  const transportationOptions = useMemo(() => {
    if (!tripPlan.source || !tripPlan.destination) return [];
    return getTransportationOptions(tripPlan.source, tripPlan.destination);
  }, [tripPlan.source, tripPlan.destination]);

  const accommodations = useMemo(() => {
    if (!tripPlan.destination) return [];
    return getAccommodations(tripPlan.destination);
  }, [tripPlan.destination]);

  const budget: BudgetBreakdown = useMemo(() => {
    const transportationCost = tripPlan.transportation?.cost || 0;
    const accommodationCost = 
      (tripPlan.accommodation?.pricePerNight || 0) * tripPlan.numberOfNights;
    const foodCost = tripPlan.foodCostPerDay * (tripPlan.numberOfNights + 1); // +1 for travel days
    const sightseeingCost = tripPlan.sightseeingCost || 0;
    const guideCost = tripPlan.guideCostPerDay * tripPlan.numberOfNights;
    const translationCost = tripPlan.translationServiceCost * tripPlan.numberOfNights;

    return {
      transportationCost,
      accommodationCost,
      foodCost,
      sightseeingCost,
      guideCost,
      translationCost,
      totalCost: transportationCost + accommodationCost + foodCost + sightseeingCost + guideCost + translationCost,
    };
  }, [
    tripPlan.transportation, 
    tripPlan.accommodation, 
    tripPlan.numberOfNights,
    tripPlan.foodCostPerDay,
    tripPlan.sightseeingCost,
    tripPlan.guideCostPerDay,
    tripPlan.translationServiceCost,
  ]);

  const handleSourceSelect = (source: string) => {
    setTripPlan((prev) => ({
      ...prev,
      source,
      transportation: null, // Reset transportation when source changes
    }));
  };

  const handleDestinationSelect = (destination: string) => {
    setTripPlan((prev) => ({
      ...prev,
      destination,
      transportation: null,
      accommodation: null,
      numberOfNights: 1,
    }));
  };

  const handleTransportationSelect = (transportation: TransportationOption) => {
    setTripPlan((prev) => ({ ...prev, transportation }));
  };

  const handleAccommodationSelect = (accommodation: Accommodation) => {
    setTripPlan((prev) => ({ ...prev, accommodation }));
  };

  const handleNightsChange = (nights: number) => {
    setTripPlan((prev) => ({ ...prev, numberOfNights: nights }));
  };

  const handleFoodCostChange = (cost: number) => {
    setTripPlan((prev) => ({ ...prev, foodCostPerDay: cost }));
  };

  const handleSightseeingCostChange = (cost: number) => {
    setTripPlan((prev) => ({ ...prev, sightseeingCost: cost }));
  };

  const handleGuideCostChange = (cost: number) => {
    setTripPlan((prev) => ({ ...prev, guideCostPerDay: cost }));
  };

  const handleTranslationCostChange = (cost: number) => {
    setTripPlan((prev) => ({ ...prev, translationServiceCost: cost }));
  };

  const handleCheapestCombination = (transportation: TransportationOption, accommodation: Accommodation) => {
    setTripPlan((prev) => ({
      ...prev,
      transportation,
      accommodation,
    }));
  };

  const handleLoadTrip = (trip: TripPlan) => {
    setTripPlan(trip);
  };

  const hasSelection = tripPlan.source !== '' && tripPlan.destination !== '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        {/* Header */}
        <header className="text-center mb-12 animate-fadeIn">
          <div className="inline-block transform transition-transform duration-300 hover:scale-105">
            <div className="relative">
              <h1 className="text-6xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent mb-4">
                🌍 TravelWise
              </h1>
              <div className="absolute -top-2 -right-2 w-20 h-20 bg-yellow-400 rounded-full opacity-20 blur-xl animate-pulse-slow"></div>
            </div>
          </div>
          <p className="text-xl text-gray-600 font-medium">
            Smart Trip Cost Planner - Plan your journey with confidence
          </p>
        </header>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Destination Selection */}
          <DestinationSelector
            onSourceSelect={handleSourceSelect}
            onDestinationSelect={handleDestinationSelect}
            selectedSource={tripPlan.source}
            selectedDestination={tripPlan.destination}
          />

          {/* Transportation and Accommodation Grid */}
          {hasSelection && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Transportation Options */}
              <div className="lg:col-span-2 space-y-8">
                {/* Cheapest Combination Suggestion */}
                {transportationOptions.length > 0 && accommodations.length > 0 && (
                  <CheapestCombinationComponent
                    transportationOptions={transportationOptions}
                    accommodations={accommodations}
                    numberOfNights={tripPlan.numberOfNights}
                    onSelectCombination={handleCheapestCombination}
                    destination={tripPlan.destination}
                  />
                )}

                <TransportationOptions
                  options={transportationOptions}
                  selectedOption={tripPlan.transportation}
                  onSelect={handleTransportationSelect}
                  destination={tripPlan.destination}
                />

                {/* Accommodation Options */}
                <AccommodationOptions
                  accommodations={accommodations}
                  selectedAccommodation={tripPlan.accommodation}
                  onSelect={handleAccommodationSelect}
                  numberOfNights={tripPlan.numberOfNights}
                  onNightsChange={handleNightsChange}
                  destination={tripPlan.destination}
                />

                {/* Food & Sightseeing Input */}
                <FoodSightseeingInput
                  foodCostPerDay={tripPlan.foodCostPerDay}
                  sightseeingCost={tripPlan.sightseeingCost}
                  numberOfNights={tripPlan.numberOfNights}
                  onFoodCostChange={handleFoodCostChange}
                  onSightseeingCostChange={handleSightseeingCostChange}
                  destination={tripPlan.destination}
                />

                {/* Guide & Translation Services */}
                <GuideCostInput
                  guideCostPerDay={tripPlan.guideCostPerDay}
                  translationServiceCost={tripPlan.translationServiceCost}
                  numberOfNights={tripPlan.numberOfNights}
                  onGuideCostChange={handleGuideCostChange}
                  onTranslationCostChange={handleTranslationCostChange}
                  destination={tripPlan.destination}
                />

                {/* Travel Checklist */}
                <TravelChecklist />
              </div>

              {/* Budget Summary Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                <BudgetSummary
                  budget={budget}
                  source={tripPlan.source}
                  destination={tripPlan.destination}
                  hasSelection={hasSelection}
                />
                
                {/* Currency Converter */}
                {hasSelection && (
                  <CurrencyConverter destination={tripPlan.destination} />
                )}

                {/* Save Trip Button */}
                <div className="flex justify-center">
                  <SaveTripButton trip={tripPlan} />
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!hasSelection && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">✈️</div>
              <p className="text-xl text-gray-600">
                Select source and destination to start planning your trip!
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p>© 2024 TravelWise - Your Smart Travel Companion</p>
        </footer>

        {/* Saved Trips Button */}
        <SavedTrips onLoadTrip={handleLoadTrip} />

        {/* Travel Tips Button */}
        <TravelTips destination={tripPlan.destination} />
      </div>
    </div>
  );
}

export default App;

