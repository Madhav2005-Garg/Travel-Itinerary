import React, { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Planner from './pages/Planner';
import SavedTrips from './pages/SavedTrips';
import Profile from './pages/Profile';
import ThemeToggle from './components/ThemeToggle';
import Navbar from './components/Navbar';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const AppShell: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('theme') as 'light' | 'dark') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="min-h-screen w-full relative">
      <div className="parallax-world"></div>
      <Navbar rightSlot={<ThemeToggle theme={theme} onToggle={toggleTheme} />} />
      <main className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/saved" element={<SavedTrips />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer className="text-center py-8 text-sm text-gray-500">
        <p>© {year} Wander8. Powered by Google Gemini & Google Maps.</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <AppShell />
    </BrowserRouter>
  );
};

export default App;