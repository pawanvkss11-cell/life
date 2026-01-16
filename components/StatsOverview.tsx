
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { RoutineItem, Category } from '../types';

interface StatsOverviewProps {
  routine: RoutineItem[];
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ routine }) => {
  const categoryStats = routine.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(categoryStats).map(([name, value]) => ({ name, value }));
  
  const completionRate = (routine.filter(r => r.completed).length / routine.length) * 100;

  const COLORS = ['#10b981', '#6366f1', '#f97316', '#3b82f6', '#a855f7', '#64748b', '#f59e0b'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Routine Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center text-center">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">Daily Progress</h3>
        <div className="relative w-40 h-40 mx-auto">
          <svg className="w-full h-full" viewBox="0 0 36 36">
            <path
              className="text-gray-100 stroke-current"
              strokeWidth="3"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-emerald-500 stroke-current"
              strokeWidth="3"
              strokeDasharray={`${completionRate}, 100`}
              strokeLinecap="round"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <text x="18" y="20.35" className="text-2xl font-bold fill-current text-gray-800 text-center" textAnchor="middle">
              {Math.round(completionRate)}%
            </text>
          </svg>
        </div>
        <p className="mt-4 text-sm text-gray-500 font-medium">
          {routine.filter(r => r.completed).length} / {routine.length} Tasks Completed
        </p>
      </div>
    </div>
  );
};

export default StatsOverview;
