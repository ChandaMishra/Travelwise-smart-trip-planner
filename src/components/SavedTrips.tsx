import { useState, useEffect } from 'react';
import { TripPlan } from '../types';
import { getSavedTrips, deleteTrip, loadTrip } from '../services/tripStorage';
import { BookOpen, Trash2, MapPin, Calendar, DollarSign, X } from 'lucide-react';

interface SavedTripsProps {
  onLoadTrip: (trip: TripPlan) => void;
}

export default function SavedTrips({ onLoadTrip }: SavedTripsProps) {
  const [savedTrips, setSavedTrips] = useState<TripPlan[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSavedTrips(getSavedTrips());
    }
  }, [isOpen]);

  const handleDelete = (tripId: string) => {
    deleteTrip(tripId);
    setSavedTrips(getSavedTrips());
  };

  const handleLoad = (tripId: string) => {
    const trip = loadTrip(tripId);
    if (trip) {
      onLoadTrip(trip);
      setIsOpen(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-50"
        title="View Saved Trips"
      >
        <BookOpen className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            Saved Trip Plans
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {savedTrips.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No saved trips yet</p>
              <p className="text-gray-400 text-sm mt-2">
                Save your trip plans to view them here
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-4 h-4 text-primary-600" />
                        <span className="font-semibold text-gray-800">
                          {trip.source} → {trip.destination}
                        </span>
                      </div>
                      {trip.createdAt && (
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-4 h-4" />
                          {new Date(trip.createdAt).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => trip.id && handleDelete(trip.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                      title="Delete trip"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-2 mb-4">
                    {trip.transportation && (
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Transport:</span> {trip.transportation.name}
                      </div>
                    )}
                    {trip.accommodation && (
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Stay:</span> {trip.accommodation.name}
                      </div>
                    )}
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">Nights:</span> {trip.numberOfNights}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <div className="flex items-center gap-1 text-primary-600 font-semibold">
                      <DollarSign className="w-4 h-4" />
                      <span>
                        ${(
                          (trip.transportation?.cost || 0) +
                          (trip.accommodation?.pricePerNight || 0) * trip.numberOfNights +
                          trip.foodCostPerDay * (trip.numberOfNights + 1) +
                          trip.sightseeingCost
                        ).toFixed(2)}
                      </span>
                    </div>
                    <button
                      onClick={() => trip.id && handleLoad(trip.id)}
                      className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      Load Trip
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

