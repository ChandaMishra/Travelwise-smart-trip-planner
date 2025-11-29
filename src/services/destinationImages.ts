// Destination images mapping
export const getDestinationImage = (city: string): string => {
  const images: Record<string, string> = {
    // Indian Cities
    'Mumbai': 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=800&h=400&fit=crop',
    'Delhi': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=400&fit=crop',
    'Bangalore': 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=800&h=400&fit=crop',
    'Hyderabad': 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&h=400&fit=crop',
    'Chennai': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=400&fit=crop&q=80',
    'Kolkata': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=400&fit=crop&q=80',
    'Pune': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop&q=80',
    'Ahmedabad': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop&q=80',
    'Jaipur': 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800&h=400&fit=crop',
    'Goa': 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&h=400&fit=crop',
    'Shimla': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop',
    'Manali': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop',
    'Udaipur': 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800&h=400&fit=crop',
    'Varanasi': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=400&fit=crop&q=80',
    'Amritsar': 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800&h=400&fit=crop&q=80',
    'Rishikesh': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
    'Darjeeling': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
    'Ooty': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&q=80',
    'Mysore': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=400&fit=crop&q=80',
    'Agra': 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800&h=400&fit=crop&q=80',
    'Nashik': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop&q=80',
    'Surat': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop&q=80',
    'Lucknow': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=400&fit=crop&q=80',
    'Kochi': 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&h=400&fit=crop',
    // International Cities
    'New York': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=400&fit=crop',
    'Paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=400&fit=crop',
    'Tokyo': 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=400&fit=crop',
    'London': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=400&fit=crop',
    'Dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=400&fit=crop',
    'Sydney': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop',
    'Singapore': 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=400&fit=crop',
    'Barcelona': 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&h=400&fit=crop',
    'Rome': 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800&h=400&fit=crop',
    'Los Angeles': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=400&fit=crop',
    'Berlin': 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&h=400&fit=crop',
    'Amsterdam': 'https://images.unsplash.com/photo-1534351590666-13e3c96a135b?w=800&h=400&fit=crop',
    'Bangkok': 'https://images.unsplash.com/photo-1552465011-b4e21bf497e4?w=800&h=400&fit=crop',
    'Hong Kong': 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=400&fit=crop',
  };

  return images[city] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop';
};

