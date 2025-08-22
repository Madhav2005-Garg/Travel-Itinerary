import React from 'react';

const WelcomePlaceholder: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-gray-100">
      <div 
        className="w-full h-64 bg-cover bg-center rounded-lg mb-8 shadow-inner"
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop')"}}
      ></div>
      <h2 className="text-3xl font-bold text-gray-800">Let's plan your next adventure!</h2>
      <p className="mt-2 text-lg text-gray-500 max-w-md">
        Fill in your destination, duration, and budget, and let our AI craft a personalized itinerary just for you.
      </p>
    </div>
  );
};

export default WelcomePlaceholder;
