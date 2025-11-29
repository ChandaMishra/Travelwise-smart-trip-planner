import { TripPlan } from '../types';

const STORAGE_KEY = 'travelwise_saved_trips';

export const saveTrip = (trip: TripPlan): void => {
  const trips = getSavedTrips();
  const newTrip: TripPlan = {
    ...trip,
    id: trip.id || `trip_${Date.now()}`,
    createdAt: trip.createdAt || new Date().toISOString(),
  };
  
  const existingIndex = trips.findIndex(t => t.id === newTrip.id);
  if (existingIndex >= 0) {
    trips[existingIndex] = newTrip;
  } else {
    trips.push(newTrip);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
};

export const getSavedTrips = (): TripPlan[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const deleteTrip = (tripId: string): void => {
  const trips = getSavedTrips().filter(t => t.id !== tripId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
};

export const loadTrip = (tripId: string): TripPlan | null => {
  const trips = getSavedTrips();
  return trips.find(t => t.id === tripId) || null;
};

