import React from 'react';

interface RobotMascotProps {
  className?: string;
}

const RobotMascot: React.FC<RobotMascotProps> = ({ className }) => {
  return (
    <div className={`relative ${className || ''}`}>
      <div className="absolute -top-6 -left-6 text-2xl animate-pulse">✨</div>
      <div className="w-28 h-28 rounded-2xl bg-white/80 backdrop-blur border border-slate-200 shadow-lg grid place-items-center float-slow">
        {/* Simple cute robot */}
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-[bounce_3s_ease-in-out_infinite]">
          <rect x="10" y="16" width="44" height="32" rx="8" fill="#0ea5e9"/>
          <circle cx="26" cy="32" r="6" fill="#fff"/>
          <circle cx="38" cy="32" r="6" fill="#fff"/>
          <circle cx="26" cy="32" r="2.5" fill="#0ea5e9"/>
          <circle cx="38" cy="32" r="2.5" fill="#0ea5e9"/>
          <rect x="28" y="6" width="8" height="10" rx="3" fill="#38bdf8"/>
          <rect x="4" y="28" width="8" height="8" rx="2" fill="#38bdf8"/>
          <rect x="52" y="28" width="8" height="8" rx="2" fill="#38bdf8"/>
          <rect x="18" y="46" width="28" height="6" rx="3" fill="#22c55e"/>
        </svg>
      </div>
    </div>
  );
};

export default RobotMascot;


