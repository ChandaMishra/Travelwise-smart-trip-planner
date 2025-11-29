export interface FoodInfo {
  popularDishes: string[];
  averageMealCost: number;
  streetFoodCost: number;
  restaurantCost: number;
  description: string;
  imageUrl?: string;
}

// Food information for different destinations
export const getFoodInfo = (destination: string): FoodInfo => {
  const foodData: Record<string, FoodInfo> = {
    // Indian Cities
    'Mumbai': {
      popularDishes: ['Vada Pav', 'Pav Bhaji', 'Biryani', 'Seafood', 'Misal Pav'],
      averageMealCost: 300,
      streetFoodCost: 150,
      restaurantCost: 800,
      description: 'Famous for street food, seafood, and Maharashtrian cuisine',
      imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400',
    },
    'Delhi': {
      popularDishes: ['Butter Chicken', 'Chole Bhature', 'Paratha', 'Kebabs', 'Chaat'],
      averageMealCost: 350,
      streetFoodCost: 100,
      restaurantCost: 1000,
      description: 'Street food capital with diverse North Indian cuisine',
      imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400',
    },
    'Bangalore': {
      popularDishes: ['Dosa', 'Idli', 'Bisi Bele Bath', 'Ragi Mudde', 'Filter Coffee'],
      averageMealCost: 250,
      streetFoodCost: 80,
      restaurantCost: 700,
      description: 'South Indian delicacies and modern fusion cuisine',
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
    },
    'Goa': {
      popularDishes: ['Fish Curry', 'Prawn Balchão', 'Bebinca', 'Sorpotel', 'Goan Sausages'],
      averageMealCost: 400,
      streetFoodCost: 200,
      restaurantCost: 1200,
      description: 'Coastal cuisine with Portuguese influences',
      imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
    },
    'Hyderabad': {
      popularDishes: ['Hyderabadi Biryani', 'Haleem', 'Kebabs', 'Double Ka Meetha', 'Mirchi Bajji'],
      averageMealCost: 300,
      streetFoodCost: 120,
      restaurantCost: 900,
      description: 'Famous for biryani and rich Mughlai cuisine',
      imageUrl: 'https://images.unsplash.com/photo-1563379091339-03246963d96a?w=400',
    },
    'Chennai': {
      popularDishes: ['Idli Sambar', 'Dosa', 'Chettinad Curry', 'Filter Coffee', 'Pongal'],
      averageMealCost: 250,
      streetFoodCost: 100,
      restaurantCost: 800,
      description: 'Authentic Tamil cuisine and traditional South Indian dishes',
      imageUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400',
    },
    'Kolkata': {
      popularDishes: ['Rasgulla', 'Fish Curry', 'Kathi Rolls', 'Mishti Doi', 'Phuchka'],
      averageMealCost: 280,
      streetFoodCost: 80,
      restaurantCost: 750,
      description: 'Bengali sweets and street food culture',
      imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400',
    },
    'Jaipur': {
      popularDishes: ['Dal Baati Churma', 'Laal Maas', 'Gatte Ki Sabzi', 'Kachori', 'Ghevar'],
      averageMealCost: 300,
      streetFoodCost: 100,
      restaurantCost: 850,
      description: 'Rajasthani thali and traditional sweets',
      imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    },
    // International Cities
    'New York': {
      popularDishes: ['Pizza', 'Bagels', 'Hot Dogs', 'Cheesecake', 'Pastrami Sandwich'],
      averageMealCost: 25,
      streetFoodCost: 8,
      restaurantCost: 60,
      description: 'Diverse cuisine from around the world, famous for pizza and bagels',
      imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    },
    'Paris': {
      popularDishes: ['Croissants', 'Escargot', 'Coq au Vin', 'Crêpes', 'Macarons'],
      averageMealCost: 30,
      streetFoodCost: 10,
      restaurantCost: 80,
      description: 'French cuisine, pastries, and fine dining',
      imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    },
    'Tokyo': {
      popularDishes: ['Sushi', 'Ramen', 'Tempura', 'Takoyaki', 'Matcha Desserts'],
      averageMealCost: 20,
      streetFoodCost: 5,
      restaurantCost: 50,
      description: 'Fresh sushi, ramen, and traditional Japanese cuisine',
      imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    },
    'London': {
      popularDishes: ['Fish & Chips', 'Full English Breakfast', 'Afternoon Tea', 'Sunday Roast', 'Pies'],
      averageMealCost: 28,
      streetFoodCost: 8,
      restaurantCost: 65,
      description: 'Traditional British fare and international cuisine',
      imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    },
    'Dubai': {
      popularDishes: ['Shawarma', 'Hummus', 'Falafel', 'Lamb Mandi', 'Kunafa'],
      averageMealCost: 35,
      streetFoodCost: 12,
      restaurantCost: 90,
      description: 'Middle Eastern cuisine with international options',
      imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    },
    'Singapore': {
      popularDishes: ['Chili Crab', 'Hainanese Chicken Rice', 'Laksa', 'Char Kway Teow', 'Satay'],
      averageMealCost: 15,
      streetFoodCost: 5,
      restaurantCost: 40,
      description: 'Hawker center food and diverse Asian cuisine',
      imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    },
  };

  // Default food info
  const defaultFood: FoodInfo = {
    popularDishes: ['Local Cuisine', 'Street Food', 'Traditional Dishes'],
    averageMealCost: 20,
    streetFoodCost: 8,
    restaurantCost: 50,
    description: 'Experience local flavors and traditional dishes',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
  };

  return foodData[destination] || defaultFood;
};

