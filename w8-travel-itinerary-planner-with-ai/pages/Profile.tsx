import React from 'react';

const badges = [
  { id: 'b1', label: 'Globetrotter', icon: '🌍' },
  { id: 'b2', label: 'Weekend Warrior', icon: '⛺' },
  { id: 'b3', label: 'Food Explorer', icon: '🍜' },
];

const Profile: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/60 shadow-xl">
        <div className="relative h-40 bg-gradient-to-r from-sky-400 to-amber-300">
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <div className="plane-path">
              <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 16l20-5-20-5 5 5-5 5z" fill="#ffffff"/>
              </svg>
            </div>
          </div>
        </div>
        <div className="p-6 -mt-10">
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24 rounded-full ring-4 ring-white dark:ring-slate-900 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=400&auto=format&fit=crop" alt="avatar" className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center text-2xl animate-pulse">✈️</div>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Traveler</h1>
              <p className="text-slate-600 dark:text-slate-300">Adventurer • Foodie • Map Nerd</p>
            </div>
          </div>
          <div className="mt-8">
            <h2 className="font-semibold mb-3">Achievements</h2>
            <div className="flex flex-wrap gap-3">
              {badges.map(b => (
                <span key={b.id} className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm inline-flex items-center gap-2">
                  <span>{b.icon}</span>
                  {b.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;


