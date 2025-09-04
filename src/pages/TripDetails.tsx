import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  Circle,
  DollarSign,
  List,
  Wallet
} from 'lucide-react';
import { Button, Card, CardHeader, CardContent, PackingList, BudgetTracker } from '../components';

interface Activity {
  id: string;
  title: string;
  time: string;
  duration: string;
  location: string;
  description: string;
  completed: boolean;
  category: 'attraction' | 'restaurant' | 'transport' | 'accommodation' | 'other';
}

interface DayItinerary {
  date: string;
  activities: Activity[];
}

const TripDetails: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();

  // Mock trip data - in a real app, this would come from an API
  const trip = {
    id: '1',
    title: 'European Adventure',
    destination: 'Paris, France',
    startDate: '2024-06-15',
    endDate: '2024-06-25',
    travelers: 2,
    status: 'planning' as const,
    budget: 2500,
    currency: 'EUR',
  };

  const [itineraries, setItineraries] = useState<DayItinerary[]>([
    {
      date: '2024-06-15',
      activities: [
        {
          id: '1',
          title: 'Arrival at Charles de Gaulle Airport',
          time: '10:00',
          duration: '2h',
          location: 'Paris',
          description: 'Flight from New York arrives at CDG',
          completed: true,
          category: 'transport',
        },
        {
          id: '2',
          title: 'Check into Hotel',
          time: '14:00',
          duration: '1h',
          location: 'Hotel Ritz Paris',
          description: 'Check-in and settle into the room',
          completed: false,
          category: 'accommodation',
        },
        {
          id: '3',
          title: 'Walk along Champs-Élysées',
          time: '16:00',
          duration: '2h',
          location: 'Champs-Élysées',
          description: 'Stroll down the famous avenue and window shop',
          completed: false,
          category: 'attraction',
        },
      ],
    },
    {
      date: '2024-06-16',
      activities: [
        {
          id: '4',
          title: 'Visit Eiffel Tower',
          time: '09:00',
          duration: '3h',
          location: 'Champ de Mars',
          description: 'Morning visit to the iconic landmark',
          completed: false,
          category: 'attraction',
        },
        {
          id: '5',
          title: 'Lunch at Le Jules Verne',
          time: '12:30',
          duration: '2h',
          location: 'Eiffel Tower',
          description: 'Fine dining with panoramic views',
          completed: false,
          category: 'restaurant',
        },
      ],
    },
  ]);

  const [selectedDay, setSelectedDay] = useState<string>(itineraries[0]?.date || '');
  const [activeTab, setActiveTab] = useState<'itinerary' | 'packing' | 'budget'>('itinerary');

  const selectedItinerary = itineraries.find(it => it.date === selectedDay);

  const getCategoryIcon = (category: Activity['category']) => {
    switch (category) {
      case 'attraction':
        return '🏛️';
      case 'restaurant':
        return '🍽️';
      case 'transport':
        return '✈️';
      case 'accommodation':
        return '🏨';
      default:
        return '📌';
    }
  };

  const toggleActivityCompletion = (activityId: string) => {
    setItineraries(prev =>
      prev.map(day => ({
        ...day,
        activities: day.activities.map(activity =>
          activity.id === activityId
            ? { ...activity, completed: !activity.completed }
            : activity
        ),
      }))
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });
  };

  const getDaysBetween = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const totalDays = getDaysBetween(trip.startDate, trip.endDate);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Trip Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link
              to="/planner"
              className="text-wanderlog-primary hover:text-wanderlog-primary/80 font-medium"
            >
              ← Back to Trips
            </Link>
            <Button variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Edit Trip
            </Button>
          </div>

          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{trip.title}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 mr-2" />
                      {trip.destination}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-5 w-5 mr-2" />
                      {trip.travelers} traveler{trip.travelers !== 1 ? 's' : ''}
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="h-5 w-5 mr-2" />
                      Budget: {trip.currency} {trip.budget.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="mt-4 lg:mt-0">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                    {trip.status}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('itinerary')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'itinerary'
                    ? 'border-wanderlog-primary text-wanderlog-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Calendar className="h-5 w-5 mr-2 inline" />
                Itinerary
              </button>
              <button
                onClick={() => setActiveTab('packing')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'packing'
                    ? 'border-wanderlog-primary text-wanderlog-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <List className="h-5 w-5 mr-2 inline" />
                Packing List
              </button>
              <button
                onClick={() => setActiveTab('budget')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'budget'
                    ? 'border-wanderlog-primary text-wanderlog-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Wallet className="h-5 w-5 mr-2 inline" />
                Budget
              </button>
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'itinerary' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Day Selector */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-gray-900">Trip Days</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Array.from({ length: totalDays }, (_, i) => {
                    const date = new Date(trip.startDate);
                    date.setDate(date.getDate() + i);
                    const dateString = date.toISOString().split('T')[0];
                    const dayItinerary = itineraries.find(it => it.date === dateString);

                    return (
                      <button
                        key={dateString}
                        onClick={() => setSelectedDay(dateString)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedDay === dateString
                            ? 'bg-wanderlog-primary text-white'
                            : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        <div className="font-medium">
                          Day {i + 1}
                        </div>
                        <div className="text-sm opacity-75">
                          {formatDate(dateString)}
                        </div>
                        {dayItinerary && (
                          <div className="text-xs opacity-60 mt-1">
                            {dayItinerary.activities.length} activities
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Itinerary Details */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedDay ? formatDate(selectedDay) : 'Select a day'}
                  </h3>
                </div>
              </CardHeader>
              <CardContent>
                {selectedItinerary ? (
                  <div className="space-y-4">
                    {selectedItinerary.activities.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <button
                          onClick={() => toggleActivityCompletion(activity.id)}
                          className="mt-1"
                        >
                          {activity.completed ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <Circle className="h-5 w-5 text-gray-400" />
                          )}
                        </button>

                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">{getCategoryIcon(activity.category)}</span>
                              <h4 className={`font-medium ${activity.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                {activity.title}
                              </h4>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Clock className="h-4 w-4" />
                              <span>{activity.time}</span>
                              <span>•</span>
                              <span>{activity.duration}</span>
                            </div>
                          </div>

                          <div className="flex items-center text-sm text-gray-600 mb-2">
                            <MapPin className="h-4 w-4 mr-1" />
                            {activity.location}
                          </div>

                          {activity.description && (
                            <p className="text-sm text-gray-700">{activity.description}</p>
                          )}
                        </div>

                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}

                    {selectedItinerary.activities.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <Calendar className="mx-auto h-12 w-12 mb-4 opacity-50" />
                        <p>No activities planned for this day yet.</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <Calendar className="mx-auto h-16 w-16 mb-4 opacity-50" />
                    <p className="text-lg font-medium">Select a day to view itinerary</p>
                    <p className="text-sm">Choose a day from the sidebar to see your planned activities</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
        )}

        {activeTab === 'packing' && (
          <div className="max-w-4xl mx-auto">
            <PackingList tripId={trip.id} />
          </div>
        )}

        {activeTab === 'budget' && (
          <div className="max-w-4xl mx-auto">
            <BudgetTracker tripId={trip.id} totalBudget={trip.budget} currency={trip.currency} />
          </div>
        )}
      </div>
    </div>
  );
};

export default TripDetails;
