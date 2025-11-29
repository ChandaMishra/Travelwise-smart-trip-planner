import { TransportationOption, Accommodation } from '../types';

// Calculate distance multiplier based on source and destination
const calculateDistanceMultiplier = (source: string, destination: string): number => {
  // Mock distance calculation - in real app, use Google Maps API
  const cityPairs: Record<string, number> = {
    'New York-Paris': 1.2,
    'New York-Tokyo': 1.5,
    'New York-London': 1.1,
    'Paris-London': 0.8,
    'London-Dubai': 1.3,
    'Mumbai-Dubai': 0.9,
    'Mumbai-Singapore': 0.7,
  };
  
  const key = `${source}-${destination}`;
  const reverseKey = `${destination}-${source}`;
  return cityPairs[key] || cityPairs[reverseKey] || 1.0;
};

// Indian cities list for pricing
const indianCities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata',
  'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur',
  'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Patna',
  'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad',
  'Meerut', 'Rajkot', 'Varanasi', 'Srinagar', 'Amritsar', 'Navi Mumbai',
  'Aurangabad', 'Solapur', 'Bhubaneswar', 'Goa', 'Shimla', 'Manali',
  'Udaipur', 'Jodhpur', 'Rishikesh', 'Darjeeling', 'Ooty', 'Mysore',
  'Kochi', 'Trivandrum', 'Coimbatore', 'Madurai', 'Tirupati', 'Pondicherry'
];

const isIndianCity = (city: string): boolean => {
  return indianCities.some(c => c.toLowerCase() === city.toLowerCase());
};

// Mock transportation data - In a real app, this would come from an API
export const getTransportationOptions = (source: string, destination: string): TransportationOption[] => {
  const baseCosts: Record<string, number> = {
    'New York': 500,
    'Paris': 800,
    'Tokyo': 1200,
    'London': 700,
    'Dubai': 900,
    'Sydney': 1500,
    'Mumbai': 6000, // INR equivalent
    'Delhi': 5000,
    'Bangalore': 5500,
    'Hyderabad': 5200,
    'Chennai': 5300,
    'Kolkata': 4800,
    'Pune': 4500,
    'Ahmedabad': 4700,
    'Jaipur': 4000,
    'Goa': 3500,
    'Shimla': 3000,
    'Manali': 3200,
    'Udaipur': 3800,
    'Varanasi': 3500,
    'Amritsar': 4200,
    'Rishikesh': 2800,
    'Darjeeling': 2500,
    'Ooty': 3000,
    'Mysore': 4000,
    'Kochi': 4500,
    'Agra': 3500,
    'Singapore': 1000,
  };

  // For Indian cities, use INR pricing directly; for others, use USD
  const isIndian = isIndianCity(destination);
  const defaultCost = isIndian ? 5000 : 500;
  const baseCost = (baseCosts[destination] || defaultCost) * calculateDistanceMultiplier(source, destination);

  return [
    {
      id: 'flight',
      mode: 'flight',
      name: 'Flight',
      cost: baseCost,
      duration: '2-8 hours',
      durationHours: 5,
      convenienceScore: 9, // Very convenient
      icon: '✈️',
    },
    {
      id: 'train',
      mode: 'train',
      name: 'Train',
      cost: baseCost * 0.4,
      duration: '4-12 hours',
      durationHours: 8,
      convenienceScore: 7, // Good convenience
      icon: '🚂',
    },
    {
      id: 'bus',
      mode: 'bus',
      name: 'Bus',
      cost: baseCost * 0.2,
      duration: '6-15 hours',
      durationHours: 10,
      convenienceScore: 5, // Moderate convenience
      icon: '🚌',
    },
    {
      id: 'car',
      mode: 'car',
      name: 'Self-Drive (Car Rental)',
      cost: baseCost * 0.3,
      duration: '5-10 hours',
      durationHours: 7,
      convenienceScore: 6, // Good but requires driving
      icon: '🚗',
    },
    {
      id: 'taxi',
      mode: 'taxi',
      name: 'Cab/Taxi',
      cost: baseCost * 0.5,
      duration: '3-8 hours',
      durationHours: 5,
      convenienceScore: 8, // Very convenient but expensive
      icon: '🚕',
    },
  ];
};

// Mock accommodation data
export const getAccommodations = (destination: string): Accommodation[] => {
  const isIndian = isIndianCity(destination);
  
  // Base prices in USD, will be converted for Indian cities
  const basePrices = {
    luxury: isIndian ? 12000 : 150,
    midRange: isIndian ? 6000 : 80,
    budget: isIndian ? 1500 : 25,
    resort: isIndian ? 15000 : 200,
    lodge: isIndian ? 4500 : 60,
    apartment: isIndian ? 5500 : 70,
  };

  return [
    {
      id: 'hotel-1',
      name: isIndian ? 'Taj Luxury Hotel' : 'Luxury Grand Hotel',
      type: 'hotel',
      pricePerNight: basePrices.luxury,
      rating: 4.8,
      distance: '0.5 km from city center',
      amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym'],
    },
    {
      id: 'hotel-2',
      name: isIndian ? 'Comfort Inn City Center' : 'Comfort Inn Downtown',
      type: 'hotel',
      pricePerNight: basePrices.midRange,
      rating: 4.2,
      distance: '1.2 km from city center',
      amenities: ['WiFi', 'Breakfast', 'Parking'],
    },
    {
      id: 'hostel-1',
      name: isIndian ? 'Backpacker Hostel' : 'Backpacker Hostel',
      type: 'hostel',
      pricePerNight: basePrices.budget,
      rating: 4.0,
      distance: '2.0 km from city center',
      amenities: ['WiFi', 'Common Kitchen', 'Laundry'],
    },
    {
      id: 'resort-1',
      name: isIndian ? 'Beachside Resort' : 'Beachside Resort',
      type: 'resort',
      pricePerNight: basePrices.resort,
      rating: 4.9,
      distance: '5.0 km from city center',
      amenities: ['WiFi', 'Pool', 'Beach Access', 'Spa', 'Restaurant', 'Bar'],
    },
    {
      id: 'lodge-1',
      name: isIndian ? 'Heritage Lodge' : 'Mountain View Lodge',
      type: 'lodge',
      pricePerNight: basePrices.lodge,
      rating: 4.3,
      distance: '3.5 km from city center',
      amenities: ['WiFi', 'Parking', 'Restaurant'],
    },
    {
      id: 'apartment-1',
      name: isIndian ? 'Cozy Apartment' : 'Cozy Apartment',
      type: 'apartment',
      pricePerNight: basePrices.apartment,
      rating: 4.5,
      distance: '1.8 km from city center',
      amenities: ['WiFi', 'Kitchen', 'Washing Machine', 'Parking'],
    },
  ];
};

