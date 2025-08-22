import React from 'react';
import type { ItineraryPlan } from '../types';
import DayPlanComponent from './DayPlan';

interface ItineraryDisplayProps {
  itinerary: ItineraryPlan;
  activeDay: number | null;
  onDayHover: (day: number | null) => void;
}

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary, activeDay, onDayHover }) => {
  return (
    <div className="space-y-8">
      {itinerary.days.map((dayPlan) => (
         <DayPlanComponent 
          key={dayPlan.day} 
          dayPlan={dayPlan} 
          isActive={activeDay === dayPlan.day}
          onHover={() => onDayHover(dayPlan.day)}
          onLeave={() => onDayHover(null)}
        />
      ))}
    </div>
  );
};

export default ItineraryDisplay;