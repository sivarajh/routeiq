# Wanderlog Clone

A comprehensive travel planning application inspired by Wanderlog.com, built with React, TypeScript, and Tailwind CSS.

## Features

### 🏠 Homepage
- Modern hero section with call-to-action
- Feature showcase with key travel planning capabilities
- Testimonials section
- Responsive design

### ✈️ Trip Planning
- Create and manage multiple trips
- Detailed itinerary planning by day
- Activity management with completion tracking
- Trip overview with budget and traveler information

### 🎒 Packing List
- Organized packing list by categories
- Progress tracking
- Add custom items with quantities and notes
- Visual completion status

### 💰 Budget Tracking
- Budget overview with spending progress
- Category-based expense tracking
- Add income and expenses
- Visual budget utilization indicators

### 🗺️ Travel Guides
- Destination information and guides
- Search and filter by categories
- Popular destinations showcase
- Travel tips and recommendations

### 🏛️ Attractions Discovery
- Comprehensive attraction database
- Advanced filtering by category and price
- Favorite attractions
- Detailed attraction information with tips

### 📱 Responsive Design
- Mobile-first approach
- Responsive navigation
- Optimized for all screen sizes

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom utilities
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Build Tool**: Create React App

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wanderlog-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.tsx       # Navigation header
│   ├── Button.tsx       # Custom button component
│   ├── Card.tsx         # Card layout components
│   ├── PackingList.tsx  # Packing list functionality
│   └── BudgetTracker.tsx # Budget tracking component
├── pages/               # Page components
│   ├── Home.tsx         # Homepage
│   ├── TripPlanner.tsx  # Trip management
│   ├── TripDetails.tsx  # Individual trip details
│   ├── TravelGuides.tsx # Destination guides
│   └── Attractions.tsx  # Attractions discovery
├── App.tsx              # Main app component with routing
├── index.tsx            # App entry point
└── index.css            # Global styles and Tailwind imports
```

## Key Features Implementation

### Trip Management
- Create trips with destination, dates, and budget
- Day-by-day itinerary planning
- Activity tracking with completion status
- Integrated packing list and budget tracking

### Modern UI/UX
- Clean, modern design inspired by Wanderlog
- Intuitive navigation and user flows
- Responsive layout for all devices
- Smooth transitions and hover effects

### Component Architecture
- Reusable component library
- Consistent styling with Tailwind utilities
- TypeScript for type safety
- Modular and maintainable code structure

## Future Enhancements

The following features could be added to further enhance the application:

- [ ] **Road Trip Planner**: Interactive map-based route planning
- [ ] **Reservation Management**: Integration with booking systems
- [ ] **User Authentication**: Login/signup functionality
- [ ] **Real Data Integration**: Connect to travel APIs
- [ ] **Offline Support**: PWA capabilities
- [ ] **Collaborative Planning**: Multi-user trip planning

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is for educational purposes and is not affiliated with Wanderlog.com.

---

Built with ❤️ using React and TypeScript