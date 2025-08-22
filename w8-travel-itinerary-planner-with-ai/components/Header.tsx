import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-left">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500 leading-tight">
        W8 AI Travel Planner
      </h1>
      <p className="mt-2 text-lg text-gray-500">Your personalized adventure, intelligently planned.</p>
    </header>
  );
};

export default Header;