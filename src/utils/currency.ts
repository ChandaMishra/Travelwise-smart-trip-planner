// List of Indian cities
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

export const isIndianCity = (city: string): boolean => {
  return indianCities.some(indianCity => 
    city.toLowerCase() === indianCity.toLowerCase()
  );
};

export const getCurrency = (city: string): { symbol: string; code: string; exchangeRate: number } => {
  if (isIndianCity(city)) {
    return {
      symbol: '₹',
      code: 'INR',
      exchangeRate: 83, // Approximate USD to INR rate
    };
  }
  return {
    symbol: '$',
    code: 'USD',
    exchangeRate: 1,
  };
};

export const formatCurrency = (amount: number, city: string): string => {
  const currency = getCurrency(city);
  const formattedAmount = amount * currency.exchangeRate;
  
  if (currency.code === 'INR') {
    // Indian number formatting (lakhs, crores)
    if (formattedAmount >= 10000000) {
      return `₹${(formattedAmount / 10000000).toFixed(2)} Cr`;
    } else if (formattedAmount >= 100000) {
      return `₹${(formattedAmount / 100000).toFixed(2)} L`;
    }
    return `₹${formattedAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  }
  
  return `$${formattedAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatCurrencySimple = (amount: number, city: string): string => {
  const currency = getCurrency(city);
  
  // Amount is already in the destination's currency, just format it
  if (currency.code === 'INR') {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} L`;
    }
    return `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  }
  
  return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

