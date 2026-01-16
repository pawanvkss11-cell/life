
import React, { useState, useEffect } from 'react';
import { INITIAL_DATA } from './constants.ts';
import { AppState, Expense } from './types.ts';
import RoutineTimeline from './components/RoutineTimeline.tsx';
import AICoach from './components/AICoach.tsx';
import StatsOverview from './components/StatsOverview.tsx';
import FinancialSummary from './components/FinancialSummary.tsx';
import { 
  LayoutDashboard, 
  Calendar, 
  TrendingUp, 
  Settings, 
  Menu, 
  Bell, 
  Search, 
  Flame,
  Award,
  Zap
} from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(INITIAL_DATA);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'routine' | 'finances' | 'mindset'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Persistence (Simulated)
  useEffect(() => {
    const saved = localStorage.getItem('lifeflow_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed) setState(parsed);
      } catch (e) {
        console.error("Failed to load saved data", e);
      }
    }
  }, []);

  const handleToggleRoutine = (id: string) => {
    setState(prev => ({
      ...prev,
      routine: prev.routine.map(item => 
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    }));
  };

  const handleAddExpense = (expenseData: Omit<Expense, 'id' | 'date'>) => {
    const newExpense: Expense = {
      ...expenseData,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      expenses: [...prev.expenses, newExpense]
    }));
  };

  const handleDeleteExpense = (id: string) => {
    setState(prev => ({
      ...prev,
      expenses: prev.expenses.filter(e => e.id !== id)
    }));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex text-gray-900">
      {/* Sidebar - Desktop */}
      <aside className={`fixed lg:relative z-40 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-100 h-full hidden md:block`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10 overflow-hidden">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Zap className="text-white w-6 h-6 fill-current" />
            </div>
            {isSidebarOpen && <span className="font-bold text-xl tracking-tight text-indigo-900">LifeFlow</span>}
          </div>

          <nav className="flex-grow space-y-2">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
              { id: 'routine', icon: Calendar, label: 'My Routine' },
              { id: 'finances', icon: TrendingUp, label: 'Finances' },
              { id: 'mindset', icon: Award, label: 'AI Coach' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-indigo-50 text-indigo-600 font-semibold' 
                    : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {isSidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-gray-100">
            <button className="w-full flex items-center gap-3 p-3 text-gray-400 hover:bg-gray-50 rounded-xl transition-all">
              <Settings className="w-5 h-5" />
              {isSidebarOpen && <span>Settings</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col min-w-0">
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 md:px-10 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg md:block hidden"
            >
              <Menu className="w-5 h-5 text-gray-500" />
            </button>
            <div className="relative md:block hidden">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search routine..." 
                className="pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm w-64 focus:ring-2 focus:ring-indigo-100 outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            <div className="hidden md:flex items-center gap-1 bg-orange-50 text-orange-600 px-3 py-1.5 rounded-full text-sm font-bold border border-orange-100">
              <Flame className="w-4 h-4" />
              <span>{state.user.streak} Day Streak</span>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5 text-gray-500" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold leading-none">{state.user.name}</p>
                <p className="text-[10px] text-gray-400 font-medium">PREMIUM MEMBER</p>
              </div>
              <img 
                src="https://picsum.photos/seed/lifeflow/100/100" 
                alt="Profile" 
                className="w-10 h-10 rounded-xl border border-gray-200"
              />
            </div>
          </div>
        </header>

        {/* Dynamic Viewport */}
        <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <section>
                    <div className="flex justify-between items-end mb-6">
                      <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Today's Flow</h1>
                        <p className="text-gray-500 mt-1">Consistency is the key to mastery.</p>
                      </div>
                    </div>
                    <StatsOverview routine={state.routine} />
                  </section>
                  
                  <section>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Core Priorities</h3>
                      <div className="flex flex-wrap gap-3">
                        {state.priorities.map((p, i) => (
                          <div key={i} className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-sm font-bold border border-indigo-100">
                            {p}
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                </div>

                <div className="space-y-8">
                  <AICoach state={state} />
                  <FinancialSummary 
                    budget={state.dailyBudget}
                    expenses={state.expenses}
                    onAddExpense={handleAddExpense}
                    onDeleteExpense={handleDeleteExpense}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'routine' && (
            <div className="max-w-4xl mx-auto">
              <RoutineTimeline routine={state.routine} onToggleComplete={handleToggleRoutine} />
            </div>
          )}

          {activeTab === 'finances' && (
            <div className="max-w-2xl mx-auto">
               <FinancialSummary 
                  budget={state.dailyBudget}
                  expenses={state.expenses}
                  onAddExpense={handleAddExpense}
                  onDeleteExpense={handleDeleteExpense}
                />
            </div>
          )}

          {activeTab === 'mindset' && (
            <div className="max-w-3xl mx-auto h-[600px]">
              <AICoach state={state} />
            </div>
          )}
        </div>
      </main>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50">
        {[
          { id: 'dashboard', icon: LayoutDashboard },
          { id: 'routine', icon: Calendar },
          { id: 'finances', icon: TrendingUp },
          { id: 'mindset', icon: Award },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`p-2 rounded-xl ${activeTab === item.id ? 'bg-indigo-50 text-indigo-600' : 'text-gray-400'}`}
          >
            <item.icon className="w-6 h-6" />
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
