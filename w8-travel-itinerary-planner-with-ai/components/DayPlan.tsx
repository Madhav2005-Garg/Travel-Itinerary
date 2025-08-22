import React, { useMemo, useRef, useState } from 'react';
import type { Activity, DayPlan } from '../types';
import { CameraIcon, UtensilsIcon } from './Icons';

interface DayPlanProps {
  dayPlan: DayPlan;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}

const DayPlanComponent: React.FC<DayPlanProps> = ({ dayPlan, isActive, onHover, onLeave }) => {
  const [activities, setActivities] = useState<Activity[]>(dayPlan.activities);
  const dragIndexRef = useRef<number | null>(null);

  const onDragStart = (index: number) => (e: React.DragEvent) => {
    dragIndexRef.current = index;
    e.dataTransfer.effectAllowed = 'move';
  };
  const onDragOver = (index: number) => (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };
  const onDrop = (index: number) => (e: React.DragEvent) => {
    e.preventDefault();
    const from = dragIndexRef.current;
    if (from === null || from === index) return;
    const updated = [...activities];
    const [moved] = updated.splice(from, 1);
    updated.splice(index, 0, moved);
    setActivities(updated);
    dragIndexRef.current = null;
  };

  const dining = useMemo(() => dayPlan.dining, [dayPlan.dining]);

  return (
    <div 
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`p-6 bg-white rounded-xl shadow-md border transition-all duration-300 ease-in-out ${isActive ? 'shadow-2xl border-blue-400 scale-[1.02]' : 'border-gray-100 hover:shadow-lg'}`}
    >
      <h3 className="text-2xl font-bold text-blue-700 mb-2">Day {dayPlan.day}</h3>
      <p className="text-gray-600 italic mb-6 border-l-4 border-blue-200 pl-4">{dayPlan.summary}</p>

      <div className="space-y-6">
        <div>
          <h4 className="flex items-center text-lg font-semibold text-gray-800 mb-3">
            <CameraIcon className="h-5 w-5 mr-3 text-teal-600" />
            Activities & Attractions
          </h4>
          <ul className="space-y-4">
            {activities.map((activity, index) => (
              <li
                key={activity.name}
                draggable
                onDragStart={onDragStart(index)}
                onDragOver={onDragOver(index)}
                onDrop={onDrop(index)}
                className="pl-5 border-l-2 border-gray-200 rounded-lg bg-white/50 hover:bg-white/80 transition-colors cursor-grab active:cursor-grabbing"
              >
                <div className="flex items-start gap-3">
                  <span className="select-none text-slate-400">↕</span>
                  <div>
                    <p className="font-semibold text-gray-700">{activity.name} <span className="text-sm font-normal text-gray-500 ml-2">({activity.estimated_cost})</span></p>
                    <p className="text-sm text-gray-600">{activity.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="flex items-center text-lg font-semibold text-gray-800 mb-3">
            <UtensilsIcon className="h-5 w-5 mr-3 text-orange-600" />
            Dining Recommendations
          </h4>
          <ul className="space-y-4">
            {dining.map((dining) => (
              <li key={dining.name} className="pl-5 border-l-2 border-gray-200">
                <p className="font-semibold text-gray-700">{dining.name} <span className="text-sm font-normal text-gray-500 ml-2">({dining.price_range})</span></p>
                <p className="text-sm text-gray-600">{dining.cuisine}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DayPlanComponent;