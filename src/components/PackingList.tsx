import React, { useState } from 'react';
import { Plus, CheckCircle, Circle, X, Edit } from 'lucide-react';
import { Button, Card, CardHeader, CardContent } from './index';

interface PackingItem {
  id: string;
  name: string;
  category: string;
  packed: boolean;
  quantity: number;
  notes?: string;
}

interface PackingListProps {
  tripId: string;
}

const PackingList: React.FC<PackingListProps> = ({ tripId }) => {
  const [items, setItems] = useState<PackingItem[]>([
    { id: '1', name: 'Passport', category: 'Documents', packed: true, quantity: 1 },
    { id: '2', name: 'Travel Insurance', category: 'Documents', packed: false, quantity: 1 },
    { id: '3', name: 'Credit Cards', category: 'Documents', packed: true, quantity: 2 },
    { id: '4', name: 'T-shirts', category: 'Clothing', packed: false, quantity: 5 },
    { id: '5', name: 'Jeans', category: 'Clothing', packed: false, quantity: 2 },
    { id: '6', name: 'Underwear', category: 'Clothing', packed: false, quantity: 7 },
    { id: '7', name: 'Toothbrush', category: 'Toiletries', packed: true, quantity: 1 },
    { id: '8', name: 'Toothpaste', category: 'Toiletries', packed: false, quantity: 1 },
    { id: '9', name: 'Phone Charger', category: 'Electronics', packed: true, quantity: 1 },
    { id: '10', name: 'Camera', category: 'Electronics', packed: false, quantity: 1 },
  ]);

  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Clothing',
    quantity: 1,
    notes: '',
  });

  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const categories = [
    'Clothing',
    'Documents',
    'Toiletries',
    'Electronics',
    'Medications',
    'Accessories',
    'Miscellaneous',
  ];

  const togglePacked = (id: string) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  };

  const addItem = () => {
    if (newItem.name.trim()) {
      const item: PackingItem = {
        id: Date.now().toString(),
        ...newItem,
        packed: false,
      };
      setItems([...items, item]);
      setNewItem({
        name: '',
        category: 'Clothing',
        quantity: 1,
        notes: '',
      });
      setShowAddForm(false);
    }
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, PackingItem[]>);

  const packedCount = items.filter(item => item.packed).length;
  const totalCount = items.length;
  const progressPercentage = totalCount > 0 ? (packedCount / totalCount) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Packing List</h3>
            <p className="text-sm text-gray-600">
              {packedCount} of {totalCount} items packed ({Math.round(progressPercentage)}%)
            </p>
          </div>
          <Button
            size="sm"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Item
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div
            className="bg-wanderlog-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </CardHeader>

      <CardContent>
        {/* Add Item Form */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Add New Item</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Item name"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wanderlog-primary focus:border-transparent"
              />
              <select
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wanderlog-primary focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <input
                type="number"
                min="1"
                placeholder="Quantity"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value) || 1 })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wanderlog-primary focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Notes (optional)"
                value={newItem.notes}
                onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wanderlog-primary focus:border-transparent"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
              <Button size="sm" onClick={addItem}>
                Add Item
              </Button>
            </div>
          </div>
        )}

        {/* Items by Category */}
        <div className="space-y-6">
          {Object.entries(groupedItems).map(([category, categoryItems]) => (
            <div key={category}>
              <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                {category}
                <span className="ml-2 text-xs text-gray-500">
                  ({categoryItems.filter(item => item.packed).length}/{categoryItems.length} packed)
                </span>
              </h4>
              <div className="space-y-2">
                {categoryItems.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                      item.packed
                        ? 'bg-green-50 border-green-200'
                        : 'bg-white border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3 flex-1">
                      <button
                        onClick={() => togglePacked(item.id)}
                        className="flex-shrink-0"
                      >
                        {item.packed ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-400" />
                        )}
                      </button>

                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className={`font-medium ${item.packed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                            {item.name}
                          </span>
                          {item.quantity > 1 && (
                            <span className="text-sm text-gray-500">
                              (x{item.quantity})
                            </span>
                          )}
                        </div>
                        {item.notes && (
                          <p className="text-sm text-gray-600 mt-1">{item.notes}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingItem(editingItem === item.id ? null : item.id)}
                        className="p-1"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="p-1 text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {items.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-4">🧳</div>
            <p className="text-lg font-medium mb-2">No items in your packing list yet</p>
            <p className="text-sm mb-4">Start by adding items you'll need for your trip</p>
            <Button onClick={() => setShowAddForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Item
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PackingList;
