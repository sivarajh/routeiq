import React, { useState } from 'react';
import { Plus, Minus, DollarSign } from 'lucide-react';
import { Button, Card, CardHeader, CardContent } from './index';

interface BudgetCategory {
  id: string;
  name: string;
  budgeted: number;
  spent: number;
  color: string;
}

interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  type: 'income' | 'expense';
}

interface BudgetTrackerProps {
  tripId: string;
  totalBudget: number;
  currency: string;
}

const BudgetTracker: React.FC<BudgetTrackerProps> = ({ tripId, totalBudget, currency }) => {
  const [categories] = useState<BudgetCategory[]>([
    { id: '1', name: 'Accommodation', budgeted: 1200, spent: 950, color: 'bg-blue-500' },
    { id: '2', name: 'Transportation', budgeted: 400, spent: 320, color: 'bg-green-500' },
    { id: '3', name: 'Food & Dining', budgeted: 600, spent: 480, color: 'bg-yellow-500' },
    { id: '4', name: 'Activities', budgeted: 300, spent: 180, color: 'bg-purple-500' },
    { id: '5', name: 'Shopping', budgeted: 200, spent: 120, color: 'bg-pink-500' },
    { id: '6', name: 'Miscellaneous', budgeted: 200, spent: 90, color: 'bg-gray-500' },
  ]);

  const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', description: 'Hotel booking', amount: 450, category: 'Accommodation', date: '2024-06-15', type: 'expense' },
    { id: '2', description: 'Flight tickets', amount: 320, category: 'Transportation', date: '2024-06-10', type: 'expense' },
    { id: '3', description: 'Restaurant dinner', amount: 85, category: 'Food & Dining', date: '2024-06-16', type: 'expense' },
    { id: '4', description: 'Eiffel Tower tickets', amount: 65, category: 'Activities', date: '2024-06-17', type: 'expense' },
  ]);

  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    category: 'Miscellaneous',
    type: 'expense' as 'income' | 'expense',
  });

  const [showAddExpense, setShowAddExpense] = useState(false);

  const totalSpent = categories.reduce((sum, cat) => sum + cat.spent, 0);
  const totalBudgeted = categories.reduce((sum, cat) => sum + cat.budgeted, 0);
  const remainingBudget = totalBudgeted - totalSpent;
  const budgetPercentage = totalBudgeted > 0 ? (totalSpent / totalBudgeted) * 100 : 0;

  const addExpense = () => {
    if (newExpense.description && newExpense.amount) {
      const expense: Expense = {
        id: Date.now().toString(),
        ...newExpense,
        amount: parseFloat(newExpense.amount),
        date: new Date().toISOString().split('T')[0],
      };

      setExpenses([...expenses, expense]);

      // Update category spent amount
      const category = categories.find(cat => cat.name === newExpense.category);
      if (category && newExpense.type === 'expense') {
        category.spent += parseFloat(newExpense.amount);
      }

      setNewExpense({
        description: '',
        amount: '',
        category: 'Miscellaneous',
        type: 'expense',
      });
      setShowAddExpense(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return `${currency} ${amount.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Budget Overview */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900">Budget Overview</h3>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(totalBudgeted)}
              </div>
              <div className="text-sm text-gray-600">Total Budget</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-wanderlog-primary">
                {formatCurrency(totalSpent)}
              </div>
              <div className="text-sm text-gray-600">Total Spent</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${remainingBudget >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(remainingBudget)}
              </div>
              <div className="text-sm text-gray-600">Remaining</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div
              className={`h-3 rounded-full transition-all duration-300 ${
                budgetPercentage > 90 ? 'bg-red-500' :
                budgetPercentage > 75 ? 'bg-yellow-500' : 'bg-wanderlog-primary'
              }`}
              style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
            />
          </div>
          <div className="text-sm text-gray-600 text-center">
            {budgetPercentage.toFixed(1)}% of budget used
          </div>
        </CardContent>
      </Card>

      {/* Budget by Category */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Budget by Category</h3>
            <Button size="sm" onClick={() => setShowAddExpense(!showAddExpense)}>
              <Plus className="h-4 w-4 mr-1" />
              Add Expense
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Add Expense Form */}
          {showAddExpense && (
            <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
              <h4 className="text-sm font-medium text-gray-900 mb-3">Add New Expense</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Description"
                  value={newExpense.description}
                  onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wanderlog-primary focus:border-transparent"
                />
                <input
                  type="number"
                  placeholder="Amount"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wanderlog-primary focus:border-transparent"
                />
                <select
                  value={newExpense.category}
                  onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wanderlog-primary focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.name}>{category.name}</option>
                  ))}
                </select>
                <select
                  value={newExpense.type}
                  onChange={(e) => setNewExpense({ ...newExpense, type: e.target.value as 'income' | 'expense' })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wanderlog-primary focus:border-transparent"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" size="sm" onClick={() => setShowAddExpense(false)}>
                  Cancel
                </Button>
                <Button size="sm" onClick={addExpense}>
                  Add
                </Button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {categories.map((category) => {
              const percentage = category.budgeted > 0 ? (category.spent / category.budgeted) * 100 : 0;
              const isOverBudget = category.spent > category.budgeted;

              return (
                <div key={category.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${category.color}`} />
                      <span className="font-medium text-gray-900">{category.name}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {formatCurrency(category.spent)} / {formatCurrency(category.budgeted)}
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isOverBudget ? 'bg-red-500' : 'bg-wanderlog-primary'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{percentage.toFixed(1)}% used</span>
                    {isOverBudget && (
                      <span className="text-red-600 font-medium">
                        Over by {formatCurrency(category.spent - category.budgeted)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Expenses */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {expenses.slice(-5).reverse().map((expense) => (
              <div key={expense.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${
                    expense.type === 'expense' ? 'bg-red-100' : 'bg-green-100'
                  }`}>
                    {expense.type === 'expense' ? (
                      <Minus className="h-4 w-4 text-red-600" />
                    ) : (
                      <Plus className="h-4 w-4 text-green-600" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{expense.description}</div>
                    <div className="text-sm text-gray-600">{expense.category} • {expense.date}</div>
                  </div>
                </div>
                <div className={`font-medium ${
                  expense.type === 'expense' ? 'text-red-600' : 'text-green-600'
                }`}>
                  {expense.type === 'expense' ? '-' : '+'}{formatCurrency(expense.amount)}
                </div>
              </div>
            ))}
          </div>

          {expenses.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <DollarSign className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No expenses yet</p>
              <p className="text-sm mb-4">Start tracking your trip expenses</p>
              <Button onClick={() => setShowAddExpense(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add First Expense
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BudgetTracker;
