import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components';
import Home from './pages/Home';
import TripPlanner from './pages/TripPlanner';
import TripDetails from './pages/TripDetails';
import TravelGuides from './pages/TravelGuides';
import Attractions from './pages/Attractions';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/planner" element={<TripPlanner />} />
          <Route path="/trip/:tripId" element={<TripDetails />} />
          <Route path="/guides" element={<TravelGuides />} />
          <Route path="/attractions" element={<Attractions />} />
          <Route path="/hotels" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl font-bold">Hotels - Coming Soon!</h1></div>} />
          <Route path="/login" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl font-bold">Login - Coming Soon!</h1></div>} />
          <Route path="/register" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl font-bold">Register - Coming Soon!</h1></div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
