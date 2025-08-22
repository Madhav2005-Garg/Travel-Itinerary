import React from 'react';

type TripCard = {
  id: string;
  title: string;
  image: string;
  meta: string;
};

const demo: TripCard[] = [
  { id: '1', title: 'Kyoto in Spring', image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=1400&auto=format&fit=crop', meta: '5 days · ¥ Budget' },
  { id: '2', title: 'Santorini Sunset', image: 'https://images.unsplash.com/photo-1506968430777-bf7784a87f22?q=80&w=1400&auto=format&fit=crop', meta: '3 days · € Budget' },
  { id: '3', title: 'Iceland Ring Road', image: 'https://images.unsplash.com/photo-1500043357865-c6b8827edf40?q=80&w=1400&auto=format&fit=crop', meta: '7 days · $$' },
  { id: '4', title: 'New York Weekender', image: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=1400&auto=format&fit=crop', meta: '2 days · $' },
  { id: '5', title: 'Bali Escape', image: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?q=80&w=1400&auto=format&fit=crop', meta: '6 days · $$' },
];

const SavedTrips: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold">Saved Trips</h1>
          <p className="text-slate-600 dark:text-slate-300">Your collection of past and future adventures.</p>
        </div>
      </div>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]"><div className="break-inside-avoid">
        {demo.map((trip) => (
          <div key={trip.id} className="mb-6 group break-inside-avoid">
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/60 shadow-lg">
              <div className="relative">
                <img src={trip.image} alt="" className="w-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 right-2 text-2xl">🌤️</div>
                <div className="absolute bottom-2 left-2 text-2xl">🏨</div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">{trip.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{trip.meta}</p>
              </div>
            </div>
          </div>
        ))}
      </div></div>
    </div>
  );
};

export default SavedTrips;


