import React from 'react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
  return (
    <button
      aria-label="Toggle theme"
      onClick={onToggle}
      className="relative w-12 h-6 rounded-full bg-slate-300 dark:bg-slate-700 transition-colors"
    >
      <span
        className={`absolute top-0.5 ${theme === 'light' ? 'left-0.5' : 'left-6'} w-5 h-5 rounded-full bg-yellow-400 dark:bg-blue-400 shadow transition-all`}
      >
        {/* sun/moon rays */}
        <span className="absolute inset-0 rounded-full mix-blend-screen">
          <span className="absolute -top-1 left-2 w-0.5 h-1.5 bg-yellow-300 rounded-full"></span>
          <span className="absolute top-2 -left-1 w-1.5 h-0.5 bg-yellow-300 rounded-full"></span>
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;


