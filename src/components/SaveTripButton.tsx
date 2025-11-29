import { useState } from 'react';
import { TripPlan } from '../types';
import { saveTrip } from '../services/tripStorage';
import { Save, Check } from 'lucide-react';

interface SaveTripButtonProps {
  trip: TripPlan;
  disabled?: boolean;
}

export default function SaveTripButton({ trip, disabled }: SaveTripButtonProps) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!trip.source || !trip.destination) {
      return;
    }

    saveTrip(trip);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const canSave = trip.source && trip.destination && !disabled;

  return (
    <button
      onClick={handleSave}
      disabled={!canSave}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
        canSave
          ? saved
            ? 'bg-green-500 text-white shadow-md'
            : 'bg-primary-600 hover:bg-primary-700 text-white shadow-md hover:shadow-lg'
          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
      }`}
    >
      {saved ? (
        <>
          <Check className="w-5 h-5" />
          <span>Trip Saved!</span>
        </>
      ) : (
        <>
          <Save className="w-5 h-5" />
          <span>Save Trip Plan</span>
        </>
      )}
    </button>
  );
}

