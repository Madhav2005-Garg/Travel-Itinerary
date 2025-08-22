import React from 'react';

interface TimelineProps {
  totalDays: number;
  activeDay: number | null;
  onSelectDay: (day: number) => void;
}

const Timeline: React.FC<TimelineProps> = ({ totalDays, activeDay, onSelectDay }) => {
  const percent = activeDay ? (activeDay / totalDays) * 100 : 0;
  return (
    <div className="w-full">
      <div className="timeline-bar">
        <div className="timeline-fill" style={{ width: `${percent}%` }} />
      </div>
      <div className="relative mt-3 flex items-center justify-between">
        {Array.from({ length: totalDays }).map((_, i) => {
          const day = i + 1;
          const isActive = activeDay === day;
          return (
            <button
              key={day}
              onClick={() => onSelectDay(day)}
              className={`w-8 h-8 rounded-full grid place-items-center text-xs font-semibold transition-transform ${isActive ? 'bg-gradient-to-r from-sky-500 to-amber-500 text-white scale-105' : 'bg-white/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'}`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;


