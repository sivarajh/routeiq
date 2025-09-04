import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Users, Star, ArrowRight, CheckCircle } from 'lucide-react';
import { Button, Card } from '../components';

const Home: React.FC = () => {
  const features = [
    {
      icon: <Calendar className="h-8 w-8 text-wanderlog-primary" />,
      title: 'Trip Itinerary Planning',
      description: 'Create detailed day-by-day itineraries for your perfect trip',
    },
    {
      icon: <MapPin className="h-8 w-8 text-wanderlog-secondary" />,
      title: 'Discover Attractions',
      description: 'Find the best attractions, restaurants, and hidden gems',
    },
    {
      icon: <Users className="h-8 w-8 text-wanderlog-accent" />,
      title: 'Road Trip Planning',
      description: 'Plan epic road trips with optimized routes and stops',
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-wanderlog-primary" />,
      title: 'Reservation Management',
      description: 'Keep all your bookings organized in one place',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'New York, USA',
      rating: 5,
      text: 'Wanderlog made planning our European vacation so much easier. Everything was organized perfectly!',
    },
    {
      name: 'Mike Chen',
      location: 'Toronto, Canada',
      rating: 5,
      text: 'The itinerary feature saved us hours of work. Highly recommend for any traveler.',
    },
    {
      name: 'Emma Wilson',
      location: 'London, UK',
      rating: 5,
      text: 'Found amazing restaurants and attractions I never would have discovered otherwise.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-wanderlog-primary/5 to-wanderlog-secondary/5 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              One app for all your{' '}
              <span className="text-gradient">travel planning</span>{' '}
              needs
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Plan perfect trips with our comprehensive travel planner. Create itineraries,
              discover attractions, manage reservations, and pack efficiently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/planner">
                <Button size="lg" className="btn-primary">
                  Start Planning
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Features to replace all your other tools
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to plan, organize, and execute the perfect trip
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What travelers are raving about
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-wanderlog-primary to-wanderlog-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to plan your next adventure?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of travelers who use Wanderlog to create unforgettable experiences
          </p>
          <Link to="/register">
            <Button size="lg" className="bg-white text-wanderlog-primary hover:bg-gray-50">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
