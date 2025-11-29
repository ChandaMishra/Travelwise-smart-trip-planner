export interface TransportationOption {
  id: string;
  mode: 'bus' | 'train' | 'flight' | 'taxi' | 'car' | 'bike';
  name: string;
  cost: number;
  duration: string;
  durationHours: number; // For calculations
  convenienceScore: number; // 1-10 scale
  icon: string;
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'hotel' | 'hostel' | 'resort' | 'lodge' | 'apartment';
  pricePerNight: number;
  rating: number;
  distance: string;
  amenities: string[];
}

export interface TripPlan {
  id?: string;
  source: string;
  destination: string;
  transportation: TransportationOption | null;
  accommodation: Accommodation | null;
  numberOfNights: number;
  foodCostPerDay: number;
  sightseeingCost: number;
  guideCostPerDay: number;
  translationServiceCost: number;
  createdAt?: string;
}

export interface BudgetBreakdown {
  transportationCost: number;
  accommodationCost: number;
  foodCost: number;
  sightseeingCost: number;
  guideCost: number;
  translationCost: number;
  totalCost: number;
}

export interface CheapestCombination {
  transportation: TransportationOption;
  accommodation: Accommodation;
  totalCost: number;
}

