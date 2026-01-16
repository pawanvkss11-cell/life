
import React, { useState } from 'react';
import { IndianRupee, Plus, Trash2, Wallet } from 'lucide-react';
import { Expense } from '../types';

interface FinancialSummaryProps {
  budget: number;
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, 'id' | 'date'>) => void;
  onDeleteExpense: (id: string) => void;
}

const FinancialSummary: React.FC<FinancialSummaryProps> = ({ budget, expenses, onAddExpense, onDeleteExpense }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - totalSpent;
  const spendPercentage = (totalSpent / budget) * 100;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && amount) {
      onAddExpense({ title, amount: parseFloat(amount), category });
      setTitle('');
      setAmount('');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Wallet className="w-5 h-5" /> Financial Dashboard
          </h3>
          <span className="text-xs bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm">Daily Limit: ₹{budget}</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-blue-100 opacity-80 uppercase tracking-wider font-semibold">Total Spent</p>
            <p className="text-2xl font-bold">₹{totalSpent}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-blue-100 opacity-80 uppercase tracking-wider font-semibold">Remaining</p>
            <p className={`text-2xl font-bold ${remaining < 500 ? 'text-orange-200' : 'text-emerald-200'}`}>₹{remaining}</p>
          </div>
        </div>
        <div className="mt-4 h-2 bg-blue-900/30 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${spendPercentage > 100 ? 'bg-red-400' : spendPercentage > 80 ? 'bg-orange-400' : 'bg-emerald-400'}`}
            style={{ width: `${Math.min(spendPercentage, 100)}%` }}
          />
        </div>
      </div>

      <div className="p-6">
        <form onSubmit={handleSubmit} className="mb-6 flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Expense title"
            className="flex-grow min-w-[150px] px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            className="w-24 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <button type="submit" className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        </form>

        <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
          {expenses.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-4">No expenses recorded today.</p>
          ) : (
            expenses.map(expense => (
              <div key={expense.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    <IndianRupee className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">{expense.title}</h4>
                    <span className="text-[10px] text-gray-400 uppercase font-bold">{expense.category}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-gray-700">₹{expense.amount}</span>
                  <button 
                    onClick={() => onDeleteExpense(expense.id)}
                    className="p-1 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default FinancialSummary;
