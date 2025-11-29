# TravelWise - Smart Trip Cost Planner

A modern web application that helps users estimate the total cost of a trip to any destination. Users can select their source and destination, choose from various transportation options, find accommodations, and get a comprehensive budget breakdown.

## ✨ Features

### Core Features
- 🌍 **Source + Destination Selection**: Enter both source and destination cities with search functionality
- 🚗 **Multiple Transportation Modes**: Compare costs for Flight, Train, Bus, Self-Drive (Car Rental), and Cab/Taxi
- ⏱️ **Travel Duration**: See estimated travel time for each transportation mode
- ⭐ **Convenience Score**: Each transportation option includes a convenience score (1-10) to help you choose
- 🏨 **Accommodation Search**: Browse hotels, hostels, resorts, lodges, and apartments
- 📊 **Price Range Filtering**: Filter accommodations by Budget, Mid-range, or Premium options
- 💰 **Comprehensive Budget Calculator**: 
  - Transportation cost
  - Accommodation cost (per night × number of nights)
  - Food & Dining cost (optional, per day)
  - Sightseeing cost (optional, total)
  - **Total budget calculation**

### Advanced Features
- 💡 **Cheapest Combination Suggestion**: Automatically suggests the most affordable transportation + accommodation combination
- 💾 **Save Trip Plans**: Save your trip plans to localStorage and access them later
- 📚 **View Saved Trips**: Browse and load previously saved trip plans
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations and intuitive user experience

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # React components
│   ├── DestinationSelector.tsx
│   ├── TransportationOptions.tsx
│   ├── AccommodationOptions.tsx
│   └── BudgetSummary.tsx
├── services/           # Data services
│   └── mockData.ts    # Mock transportation and accommodation data
├── types.ts           # TypeScript type definitions
├── App.tsx            # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## How It Works

1. **Select Source & Destination**: Enter your starting city and destination (both required)
2. **View Cheapest Combination**: See the automatically calculated cheapest trip option
3. **Choose Transportation**: View and select from available transportation options with:
   - Approximate price
   - Travel duration
   - Convenience score (1-10)
4. **Find Accommodation**: Browse nearby hotels and stays, filter by price range (Budget/Mid-range/Premium)
5. **Set Duration**: Specify the number of nights for your stay
6. **Add Optional Costs**: Optionally add food & dining costs (per day) and sightseeing costs
7. **View Budget**: See the complete budget breakdown including all costs
8. **Save Trip Plan**: Save your trip plan for future reference
9. **Load Saved Trips**: Access and reload previously saved trip plans

## Project Structure

```
src/
├── components/          # React components
│   ├── DestinationSelector.tsx      # Source & destination input
│   ├── TransportationOptions.tsx    # Transportation mode selection
│   ├── AccommodationOptions.tsx      # Hotel/stay selection with filters
│   ├── BudgetSummary.tsx            # Budget breakdown display
│   ├── FoodSightseeingInput.tsx     # Optional cost inputs
│   ├── CheapestCombination.tsx      # Auto-suggest cheapest option
│   ├── SaveTripButton.tsx           # Save trip functionality
│   └── SavedTrips.tsx               # View saved trips
├── services/           # Data services
│   ├── mockData.ts     # Mock transportation and accommodation data
│   └── tripStorage.ts  # LocalStorage operations for saved trips
├── types.ts           # TypeScript type definitions
├── App.tsx            # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## Future Enhancements

- Integration with real travel APIs:
  - Google Maps API / Mapbox for distance calculation
  - Amadeus API for flight prices
  - Railway API for train schedules
  - Booking.com API for hotel prices
- User authentication and cloud-based trip storage
- Multiple destination support (multi-city trips)
- Export budget as PDF
- Currency conversion
- Date selection for dynamic pricing
- Weather information for destination
- Best time to travel suggestions
- Pack-list generator
- Trip itinerary builder

## License

MIT

