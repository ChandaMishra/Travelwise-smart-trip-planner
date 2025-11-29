export interface TravelTip {
  title: string;
  description: string;
  icon: string;
}

export interface DestinationInfo {
  bestTimeToVisit: string;
  weather: string;
  currency: string;
  language: string;
  tips: TravelTip[];
  attractions: string[];
}

export const getDestinationInfo = (destination: string, isIndianCity: boolean): DestinationInfo => {
  const baseInfo: Record<string, DestinationInfo> = {
    // Indian Cities
    'Mumbai': {
      bestTimeToVisit: 'November to February',
      weather: 'Tropical, hot and humid',
      currency: 'INR (₹)',
      language: 'Hindi, Marathi, English',
      tips: [
        { title: 'Local Transport', description: 'Use local trains and buses for affordable travel', icon: '🚇' },
        { title: 'Street Food', description: 'Try Vada Pav and Pav Bhaji from local vendors', icon: '🍔' },
        { title: 'Safety', description: 'Be cautious in crowded areas, keep valuables secure', icon: '🔒' },
      ],
      attractions: ['Gateway of India', 'Marine Drive', 'Elephanta Caves', 'Juhu Beach'],
    },
    'Delhi': {
      bestTimeToVisit: 'October to March',
      weather: 'Extreme - hot summers, cold winters',
      currency: 'INR (₹)',
      language: 'Hindi, English, Punjabi',
      tips: [
        { title: 'Pollution', description: 'Wear masks during winter due to air pollution', icon: '😷' },
        { title: 'Metro', description: 'Delhi Metro is the best way to travel around the city', icon: '🚇' },
        { title: 'Bargaining', description: 'Always bargain at local markets and auto-rickshaws', icon: '💬' },
      ],
      attractions: ['Red Fort', 'India Gate', 'Qutub Minar', 'Lotus Temple'],
    },
    'Goa': {
      bestTimeToVisit: 'November to March',
      weather: 'Tropical, pleasant winters',
      currency: 'INR (₹)',
      language: 'Konkani, English, Hindi',
      tips: [
        { title: 'Beaches', description: 'Visit beaches early morning or late evening to avoid crowds', icon: '🏖️' },
        { title: 'Rentals', description: 'Rent bikes or scooters for easy beach hopping', icon: '🏍️' },
        { title: 'Nightlife', description: 'Goa has vibrant nightlife, especially in North Goa', icon: '🌙' },
      ],
      attractions: ['Calangute Beach', 'Fort Aguada', 'Dudhsagar Falls', 'Basilica of Bom Jesus'],
    },
    // International Cities
    'New York': {
      bestTimeToVisit: 'April to June, September to November',
      weather: 'Temperate, four distinct seasons',
      currency: 'USD ($)',
      language: 'English',
      tips: [
        { title: 'Subway', description: 'Get a MetroCard for unlimited subway and bus rides', icon: '🚇' },
        { title: 'Tipping', description: 'Tip 15-20% at restaurants and for services', icon: '💵' },
        { title: 'Walking', description: 'NYC is very walkable, wear comfortable shoes', icon: '👟' },
      ],
      attractions: ['Statue of Liberty', 'Central Park', 'Times Square', 'Empire State Building'],
    },
    'Paris': {
      bestTimeToVisit: 'April to June, September to October',
      weather: 'Temperate, mild winters',
      currency: 'EUR (€)',
      language: 'French, English',
      tips: [
        { title: 'Museum Pass', description: 'Get Paris Museum Pass for skip-the-line access', icon: '🎫' },
        { title: 'Metro', description: 'Paris Metro is efficient, get a Navigo card', icon: '🚇' },
        { title: 'Dining', description: 'Lunch menus are cheaper than dinner, book in advance', icon: '🍽️' },
      ],
      attractions: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame', 'Champs-Élysées'],
    },
    'Tokyo': {
      bestTimeToVisit: 'March to May, September to November',
      weather: 'Temperate, humid summers',
      currency: 'JPY (¥)',
      language: 'Japanese, English (limited)',
      tips: [
        { title: 'JR Pass', description: 'Get Japan Rail Pass for unlimited train travel', icon: '🚅' },
        { title: 'Cash', description: 'Carry cash as many places don\'t accept cards', icon: '💴' },
        { title: 'Etiquette', description: 'Bow when greeting, remove shoes indoors', icon: '🙇' },
      ],
      attractions: ['Senso-ji Temple', 'Tokyo Skytree', 'Shibuya Crossing', 'Meiji Shrine'],
    },
    'Hyderabad': {
      bestTimeToVisit: 'October to March',
      weather: 'Hot summers, mild winters',
      currency: 'INR (₹)',
      language: 'Telugu, Hindi, English',
      tips: [
        { title: 'Biryani', description: 'Try authentic Hyderabadi Biryani - world famous!', icon: '🍛' },
        { title: 'Metro', description: 'Hyderabad Metro is efficient and affordable', icon: '🚇' },
        { title: 'Pearls', description: 'Famous for pearls - buy from authorized dealers only', icon: '💎' },
      ],
      attractions: ['Charminar', 'Golconda Fort', 'Hussain Sagar', 'Ramoji Film City'],
    },
    'Pune': {
      bestTimeToVisit: 'October to March',
      weather: 'Pleasant climate year-round',
      currency: 'INR (₹)',
      language: 'Marathi, Hindi, English',
      tips: [
        { title: 'IT Hub', description: 'Modern city with great infrastructure', icon: '💻' },
        { title: 'Food', description: 'Try Misal Pav and authentic Maharashtrian cuisine', icon: '🍽️' },
        { title: 'Weather', description: 'Pleasant weather makes it great for walking tours', icon: '☀️' },
      ],
      attractions: ['Shaniwar Wada', 'Aga Khan Palace', 'Sinhagad Fort', 'Osho Ashram'],
    },
    'Jaipur': {
      bestTimeToVisit: 'October to March',
      weather: 'Hot summers, pleasant winters',
      currency: 'INR (₹)',
      language: 'Hindi, Rajasthani, English',
      tips: [
        { title: 'Pink City', description: 'Known as Pink City - beautiful architecture', icon: '🏛️' },
        { title: 'Shopping', description: 'Great for handicrafts, textiles, and jewelry', icon: '🛍️' },
        { title: 'Auto-rickshaws', description: 'Negotiate prices before getting in', icon: '🛺' },
      ],
      attractions: ['Amber Fort', 'City Palace', 'Hawa Mahal', 'Jantar Mantar'],
    },
    'London': {
      bestTimeToVisit: 'April to June, September to October',
      weather: 'Temperate, rainy',
      currency: 'GBP (£)',
      language: 'English',
      tips: [
        { title: 'Oyster Card', description: 'Get Oyster Card for public transport', icon: '🚇' },
        { title: 'Museums', description: 'Many museums offer free entry', icon: '🏛️' },
        { title: 'Weather', description: 'Always carry an umbrella - rain is common', icon: '☔' },
      ],
      attractions: ['Big Ben', 'Tower Bridge', 'British Museum', 'Buckingham Palace'],
    },
  };

  // Default info for cities not in the list
  const defaultInfo: DestinationInfo = {
    bestTimeToVisit: 'Check local weather patterns',
    weather: 'Varies by season',
    currency: isIndianCity ? 'INR (₹)' : 'USD ($)',
    language: isIndianCity ? 'Hindi, English, Regional' : 'English, Local',
    tips: [
      { title: 'Research', description: 'Research local customs and culture before visiting', icon: '📚' },
      { title: 'Safety', description: 'Keep emergency contacts and embassy information handy', icon: '🆘' },
      { title: 'Budget', description: 'Plan your budget and keep some emergency cash', icon: '💰' },
    ],
    attractions: ['Local attractions', 'Cultural sites', 'Natural landmarks'],
  };

  return baseInfo[destination] || defaultInfo;
};

