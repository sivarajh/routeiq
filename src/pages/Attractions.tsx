import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Star,
  Clock,
  DollarSign,
  Camera,
  Mountain,
  Building,
  Waves,
  TreePine,
  Heart,
  Plus
} from 'lucide-react';
import { Button, Card, CardHeader, CardContent, CardFooter } from '../components';

interface Attraction {
  id: string;
  name: string;
  location: string;
  category: 'landmark' | 'nature' | 'museum' | 'beach' | 'adventure' | 'cultural';
  rating: number;
  reviews: number;
  price: 'free' | 'low' | 'medium' | 'high';
  duration: string;
  description: string;
  image: string;
  tags: string[];
  bestTime: string;
  tips: string[];
}

const Attractions: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPrice, setSelectedPrice] = useState<string>('all');
  const [favorites, setFavorites] = useState<string[]>([]);

  const attractions: Attraction[] = [
    {
      id: '1',
      name: 'Eiffel Tower',
      location: 'Paris, France',
      category: 'landmark',
      rating: 4.6,
      reviews: 2847,
      price: 'medium',
      duration: '2-3 hours',
      description: 'Iconic iron lattice tower and symbol of Paris. Enjoy panoramic views from the top.',
      image: '🗼',
      tags: ['Iconic', 'Views', 'Photography'],
      bestTime: 'Morning or Evening',
      tips: ['Book tickets in advance', 'Visit at sunset for best photos', 'Take the stairs for cheaper access'],
    },
    {
      id: '2',
      name: 'Louvre Museum',
      location: 'Paris, France',
      category: 'museum',
      rating: 4.7,
      reviews: 1923,
      price: 'medium',
      duration: '3-4 hours',
      description: 'World\'s largest art museum featuring the Mona Lisa and Venus de Milo.',
      image: '🏛️',
      tags: ['Art', 'History', 'Culture'],
      bestTime: 'Early morning to avoid crowds',
      tips: ['Get priority tickets', 'Download audio guide', 'Focus on key exhibits first'],
    },
    {
      id: '3',
      name: 'Santorini Sunset',
      location: 'Santorini, Greece',
      category: 'nature',
      rating: 4.9,
      reviews: 1234,
      price: 'free',
      duration: '1 hour',
      description: 'Experience one of the world\'s most beautiful sunsets from Oia\'s cliffside.',
      image: '🌅',
      tags: ['Sunset', 'Views', 'Romantic'],
      bestTime: 'Sunset (around 7-8 PM)',
      tips: ['Arrive early to get good spots', 'Bring water and snacks', 'Stay for the afterglow'],
    },
    {
      id: '4',
      name: 'Central Park',
      location: 'New York City, USA',
      category: 'nature',
      rating: 4.5,
      reviews: 2156,
      price: 'free',
      duration: '2-4 hours',
      description: '843-acre urban oasis with lakes, gardens, and recreational facilities.',
      image: '🌳',
      tags: ['Park', 'Relaxation', 'Outdoor'],
      bestTime: 'Morning or evening',
      tips: ['Rent a bike', 'Visit Bethesda Fountain', 'Check out the zoo'],
    },
    {
      id: '5',
      name: 'Times Square',
      location: 'New York City, USA',
      category: 'landmark',
      rating: 4.2,
      reviews: 3421,
      price: 'free',
      duration: '1-2 hours',
      description: 'The Crossroads of the World - bright lights, Broadway shows, and endless energy.',
      image: '🌟',
      tags: ['Entertainment', 'Nightlife', 'Shopping'],
      bestTime: 'Evening for full effect',
      tips: ['Visit at night', 'Take photos from above', 'Explore nearby theaters'],
    },
    {
      id: '6',
      name: 'Mount Fuji',
      location: 'Japan',
      category: 'nature',
      rating: 4.8,
      reviews: 987,
      price: 'low',
      duration: 'Full day',
      description: 'Japan\'s highest mountain and sacred symbol. Hike or take the scenic route.',
      image: '⛰️',
      tags: ['Hiking', 'Views', 'Adventure'],
      bestTime: 'May to September',
      tips: ['Check weather conditions', 'Start early for sunrise', 'Bring warm clothing'],
    },
  ];

  const categories = [
    { id: 'all', name: 'All Attractions', icon: MapPin },
    { id: 'landmark', name: 'Landmarks', icon: Building },
    { id: 'nature', name: 'Nature', icon: TreePine },
    { id: 'museum', name: 'Museums', icon: Camera },
    { id: 'beach', name: 'Beaches', icon: Waves },
    { id: 'adventure', name: 'Adventure', icon: Mountain },
    { id: 'cultural', name: 'Cultural', icon: Building },
  ];

  const priceRanges = [
    { id: 'all', name: 'All Prices', icon: DollarSign },
    { id: 'free', name: 'Free', icon: null },
    { id: 'low', name: '$', icon: null },
    { id: 'medium', name: '$$', icon: null },
    { id: 'high', name: '$$$', icon: null },
  ];

  const filteredAttractions = attractions.filter(attraction => {
    const matchesSearch = attraction.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         attraction.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         attraction.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || attraction.category === selectedCategory;
    const matchesPrice = selectedPrice === 'all' || attraction.price === selectedPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const toggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };


  const getPriceColor = (price: string) => {
    switch (price) {
      case 'free': return 'text-green-600 bg-green-100';
      case 'low': return 'text-blue-600 bg-blue-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Discover Attractions
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find amazing places to visit and create unforgettable experiences
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search attractions, locations, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wanderlog-primary focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'primary' : 'outline'}
                    size="sm"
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

          {/* Price Filter */}
          <div className="flex gap-2 overflow-x-auto">
            {priceRanges.map((price) => (
              <Button
                key={price.id}
                variant={selectedPrice === price.id ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedPrice(price.id)}
                className="whitespace-nowrap"
              >
                {price.icon && <price.icon className="h-4 w-4 mr-2" />}
                {price.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredAttractions.length} attraction{filteredAttractions.length !== 1 ? 's' : ''}
            {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
            {selectedPrice !== 'all' && ` • ${priceRanges.find(p => p.id === selectedPrice)?.name} price range`}
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAttractions.map((attraction) => {
            return (
              <Card key={attraction.id} hover>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-4xl">{attraction.image}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {attraction.name}
                        </h3>
                        <p className="text-sm text-gray-600 flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {attraction.location}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(attraction.id)}
                      className="p-1"
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          favorites.includes(attraction.id)
                            ? 'text-red-500 fill-current'
                            : 'text-gray-400'
                        }`}
                      />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{attraction.rating}</span>
                      <span className="text-sm text-gray-600">
                        ({attraction.reviews} reviews)
                      </span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriceColor(attraction.price)}`}>
                      {attraction.price === 'free' ? 'Free' :
                       attraction.price === 'low' ? '$' :
                       attraction.price === 'medium' ? '$$' : '$$$'}
                    </span>
                  </div>

                  <p className="text-gray-700 mb-3 text-sm">
                    {attraction.description}
                  </p>

                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{attraction.duration}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {attraction.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-wanderlog-primary/10 text-wanderlog-primary text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Best Time */}
                  <div className="text-sm text-gray-600 mb-3">
                    <strong>Best time:</strong> {attraction.bestTime}
                  </div>

                  {/* Quick Tips */}
                  <div className="text-sm">
                    <strong>Tips:</strong>
                    <ul className="mt-1 space-y-1">
                      {attraction.tips.slice(0, 2).map((tip, index) => (
                        <li key={index} className="text-gray-600 flex items-start">
                          <span className="text-wanderlog-primary mr-1">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <CardFooter>
                  <div className="flex space-x-2 w-full">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Plus className="h-4 w-4 mr-1" />
                      Add to Trip
                    </Button>
                    <Button size="sm" className="flex-1">
                      View Details
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {filteredAttractions.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No attractions found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or filters
            </p>
            <Button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedPrice('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Popular Tags */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Popular Tags
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {['Iconic', 'Views', 'Photography', 'Art', 'History', 'Culture', 'Sunset', 'Romantic', 'Park', 'Entertainment', 'Hiking', 'Adventure'].map((tag) => (
              <Button
                key={tag}
                variant="outline"
                size="sm"
                onClick={() => setSearchTerm(tag)}
                className="rounded-full"
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attractions;
