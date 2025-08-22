import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface NavbarProps {
  rightSlot?: React.ReactNode;
}

const Navbar: React.FC<NavbarProps> = ({ rightSlot }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 backdrop-blur bg-white/70 dark:bg-slate-900/60 border-b border-white/20 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl handwritten text-sky-600 group-hover:scale-105 transition-transform">Wander8</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">beta</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <NavLink to="/" className={({isActive}) => `hover:text-sky-600 ${isActive ? 'text-sky-600' : 'text-slate-600'}`}>Home</NavLink>
          <NavLink to="/planner" className={({isActive}) => `hover:text-sky-600 ${isActive ? 'text-sky-600' : 'text-slate-600'}`}>Planner</NavLink>
          <NavLink to="/saved" className={({isActive}) => `hover:text-sky-600 ${isActive ? 'text-sky-600' : 'text-slate-600'}`}>Saved Trips</NavLink>
          <NavLink to="/profile" className={({isActive}) => `hover:text-sky-600 ${isActive ? 'text-sky-600' : 'text-slate-600'}`}>Profile</NavLink>
        </div>
        <div className="flex items-center gap-3">
          {rightSlot}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


