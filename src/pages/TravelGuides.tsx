import React, { useState } from 'react';
import { Search, MapPin, Star, Clock, Users, Camera, Utensils, Building, Car } from 'lucide-react';
import { Button, Card, CardHeader, CardContent, CardFooter } from '../components';

interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  rating: number;
  description: string;
  bestTime: string;
  duration: string;
  highlights: string[];
  categories: {
    attractions: number;
    restaurants: number;
    hotels: number;
  };
}

const TravelGuides: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const destinations: Destination[] = [
    {
      id: '1',
      name: 'Paris',
      country: 'France',
      image: '🏛️',
      rating: 4.8,
      description: 'The City of Light offers iconic landmarks, world-class cuisine, and romantic atmosphere.',
      bestTime: 'April - October',
      duration: '5-7 days',
      highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise', 'Montmartre'],
      categories: {
        attractions: 45,
        restaurants: 120,
        hotels: 85,
      },
    },
    {
      id: '2',
      name: 'Tokyo',
      country: 'Japan',
      image: '🏯',
      rating: 4.9,
      description: 'A vibrant metropolis blending traditional culture with cutting-edge technology.',
      bestTime: 'March - May, September - November',
      duration: '7-10 days',
      highlights: ['Senso-ji Temple', 'Shibuya Crossing', 'Tokyo Skytree', 'Meiji Shrine'],
      categories: {
        attractions: 52,
        restaurants: 200,
        hotels: 95,
      },
    },
    {
      id: '3',
      name: 'Bali',
      country: 'Indonesia',
      image: '🏝️',
      rating: 4.7,
      description: 'Tropical paradise with stunning beaches, ancient temples, and vibrant culture.',
      bestTime: 'April - September',
      duration: '7-14 days',
      highlights: ['Ubud Rice Terraces', 'Tanah Lot Temple', 'Mount Batur Sunrise', 'Nusa Dua Beach'],
      categories: {
        attractions: 38,
        restaurants: 90,
        hotels: 120,
      },
    },
    {
      id: '4',
      name: 'Rome',
      country: 'Italy',
      image: '🏛️',
      rating: 4.6,
      description: 'Ancient history meets modern Italian culture in the Eternal City.',
      bestTime: 'April - June, September - October',
      duration: '4-6 days',
      highlights: ['Colosseum', 'Vatican City', 'Trevi Fountain', 'Pantheon'],
      categories: {
        attractions: 41,
        restaurants: 150,
        hotels: 78,
      },
    },
    {
      id: '5',
      name: 'New York City',
      country: 'USA',
      image: '🏙️',
      rating: 4.5,
      description: 'The city that never sleeps - Broadway shows, Central Park, and endless energy.',
      bestTime: 'April - June, September - November',
      duration: '5-7 days',
      highlights: ['Statue of Liberty', 'Times Square', 'Central Park', 'Brooklyn Bridge'],
      categories: {
        attractions: 48,
        restaurants: 180,
        hotels: 110,
      },
    },
    {
      id: '6',
      name: 'Santorini',
      country: 'Greece',
      image: '🌅',
      rating: 4.8,
      description: 'Stunning sunsets, white-washed buildings, and crystal-clear waters.',
      bestTime: 'May - October',
      duration: '4-7 days',
      highlights: ['Oia Sunset', 'Red Beach', 'Akrotiri Archaeological Site', 'Wine Tasting'],
      categories: {
        attractions: 25,
        restaurants: 60,
        hotels: 45,
      },
    },
  ];

  const filteredDestinations = destinations.filter(destination => {
    const matchesSearch = destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         destination.country.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const categories = [
    { id: 'all', name: 'All Destinations', icon: MapPin },
    { id: 'europe', name: 'Europe', icon: Building },
    { id: 'asia', name: 'Asia', icon: Camera },
    { id: 'americas', name: 'Americas', icon: Car },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Travel Guides
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover amazing destinations and get insider tips for your next adventure
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wanderlog-primary focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'primary' : 'outline'}
                    onClick={() => setSelectedCategory(category.id)}
                    className="whitespace-nowrap"
                  >
                    <IconComponent className="h-4 w-4 mr-2" />
                    {category.name}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((destination) => (
            <Card key={destination.id} hover className="cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{destination.image}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {destination.name}
                      </h3>
                      <p className="text-sm text-gray-600">{destination.country}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{destination.rating}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-gray-700 mb-4 text-sm">
                  {destination.description}
                </p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>Best time: {destination.bestTime}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    <span>Duration: {destination.duration}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Highlights:</h4>
                  <div className="flex flex-wrap gap-1">
                    {destination.highlights.slice(0, 3).map((highlight, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-wanderlog-primary/10 text-wanderlog-primary text-xs rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                    {destination.highlights.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{destination.highlights.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Categories */}
                <div className="flex justify-between text-sm text-gray-600">
                  <div className="flex items-center">
                    <Camera className="h-4 w-4 mr-1" />
                    <span>{destination.categories.attractions} attractions</span>
                  </div>
                  <div className="flex items-center">
                    <Utensils className="h-4 w-4 mr-1" />
                    <span>{destination.categories.restaurants} restaurants</span>
                  </div>
                  <div className="flex items-center">
                    <Building className="h-4 w-4 mr-1" />
                    <span>{destination.categories.hotels} hotels</span>
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Button className="w-full">
                  Explore {destination.name}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No destinations found</h3>
            <p className="text-gray-600">
              Try adjusting your search terms or browse all destinations
            </p>
          </div>
        )}

        {/* Popular Categories */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Popular Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card hover className="text-center cursor-pointer">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">🏖️</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Beach Destinations</h3>
                <p className="text-sm text-gray-600">Relax on stunning beaches</p>
              </CardContent>
            </Card>

            <Card hover className="text-center cursor-pointer">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">🏔️</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Mountain Adventures</h3>
                <p className="text-sm text-gray-600">Hike and explore nature</p>
              </CardContent>
            </Card>

            <Card hover className="text-center cursor-pointer">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">🏛️</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Historical Sites</h3>
                <p className="text-sm text-gray-600">Discover ancient history</p>
              </CardContent>
            </Card>

            <Card hover className="text-center cursor-pointer">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">🍜</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Food & Culture</h3>
                <p className="text-sm text-gray-600">Culinary adventures await</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelGuides;
