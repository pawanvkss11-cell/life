
import React from 'react';
import { RoutineItem } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { CheckCircle, Circle, Clock } from 'lucide-react';

interface RoutineTimelineProps {
  routine: RoutineItem[];
  onToggleComplete: (id: string) => void;
}

const RoutineTimeline: React.FC<RoutineTimelineProps> = ({ routine, onToggleComplete }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Daily Routine</h2>
        <span className="text-sm text-gray-500 flex items-center gap-1">
          <Clock className="w-4 h-4" /> 24-Hour Cycle
        </span>
      </div>

      <div className="relative border-l-2 border-gray-200 ml-4 space-y-8 pb-4">
        {routine.map((item) => (
          <div key={item.id} className="relative pl-8 group">
            <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white shadow-sm transition-colors ${item.completed ? 'bg-emerald-500' : 'bg-gray-300'}`} />
            
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 group-hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col md:flex-row gap-4">
              <div className="md:w-32 flex-shrink-0">
                <img 
                  src={item.imageUrl} 
                  alt={item.activity}
                  className="w-full h-24 md:h-20 object-cover rounded-lg mb-2"
                />
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full text-white ${CATEGORY_COLORS[item.category]}`}>
                  {item.category}
                </span>
              </div>

              <div className="flex-grow">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className={`font-semibold text-lg ${item.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                      {item.activity}
                    </h3>
                    <p className="text-xs text-gray-400 font-medium italic">{item.hindiActivity}</p>
                  </div>
                  <button 
                    onClick={() => onToggleComplete(item.id)}
                    className={`p-1 rounded-full transition-colors ${item.completed ? 'text-emerald-500' : 'text-gray-300 hover:text-emerald-400'}`}
                  >
                    {item.completed ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                  </button>
                </div>
                
                <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                
                <div className="flex items-center gap-4 text-xs font-medium text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.startTime} - {item.endTime}
                  </span>
                  <span>Duration: {item.duration}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoutineTimeline;
