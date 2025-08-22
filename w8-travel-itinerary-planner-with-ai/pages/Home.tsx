import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import RobotMascot from '../components/RobotMascot';

const Home: React.FC = () => {
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll('[data-reveal]')) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add('reveal-up');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.15 });
    cards.forEach(c => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 gradient-animated opacity-70"></div>
        <div className="absolute inset-0 parallax-world"></div>
        <div className="absolute inset-0 clouds-layer"></div>
        <div className="absolute inset-0 twinkles"></div>
        
        {/* Travel-themed floating elements */}
        <div className="travel-icon compass" style={{ top: '15%', right: '10%' }}>🧭</div>
        <div className="travel-icon passport" style={{ top: '25%', left: '5%' }}>📖</div>
        <div className="travel-icon camera" style={{ top: '60%', right: '15%' }}>📸</div>
        <div className="travel-icon balloon" style={{ top: '10%', left: '20%' }}>🎈</div>
        <div className="travel-icon globe" style={{ top: '70%', left: '10%' }}>🌍</div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 items-center gap-16">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur border border-white/30 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                AI-Powered Travel Planning
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                <span className="handwritten text-6xl sm:text-7xl lg:text-8xl bg-gradient-to-r from-sky-500 to-amber-500 bg-clip-text text-transparent">
                  Plan Your Perfect
                </span>
                <br />
                <span className="text-slate-800 dark:text-slate-100">Journey</span>
                <span className="inline-block ml-4 animate-bounce">✈️</span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Dream it. We map it. Discover <span className="font-semibold text-sky-600 dark:text-sky-400">lively itineraries</span> crafted by AI with maps, budgets, and must-see spots—beautifully organized day by day.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
                <Link to="/planner" className="btn-ripple group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-white bg-gradient-to-r from-sky-500 to-amber-500 shadow-xl shadow-sky-500/25 hover:shadow-amber-500/25 transition-all duration-300 hover:scale-105 font-semibold text-lg">
                  <span>Start Planning</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link to="/saved" className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur border border-slate-200/60 dark:border-slate-700/60 hover:bg-white dark:hover:bg-slate-700 transition-all duration-300 font-medium">
                  <span>View Saved Trips</span>
                  <svg className="w-4 h-4 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
                <div className="text-center">
                  <div className="text-2xl font-bold text-sky-600 dark:text-sky-400">10K+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Trips Planned</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">50+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Countries</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">98%</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Satisfaction</div>
                </div>
              </div>
            </div>
            
            <div className="relative h-96 lg:h-[500px] flex items-center justify-center">
              {/* Plane takeoff animation */}
              <div className="plane-path">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 16l20-5-20-5 5 5-5 5z" fill="#0284c7"/>
                </svg>
              </div>
              
              {/* Central illustration */}
              <div className="relative z-10">
                <div className="w-80 h-80 rounded-full bg-gradient-to-br from-sky-100/50 to-amber-100/50 backdrop-blur border border-white/30 shadow-2xl flex items-center justify-center">
                  {/* Empty container - travel elements removed */}
                </div>
              </div>
              
              {/* Robot mascot */}
              <div className="absolute -bottom-8 -right-8">
                <RobotMascot />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/50 dark:bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              Why Choose Our Travel Planner?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Experience the future of travel planning with AI-powered insights and beautiful visualizations
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🤖',
                title: 'AI-Powered Planning',
                description: 'Advanced AI crafts personalized itineraries based on your preferences, budget, and travel style.',
                features: ['Smart recommendations', 'Budget optimization', 'Local insights']
              },
              {
                icon: '🗺️',
                title: 'Interactive Maps',
                description: 'Visualize your journey with animated routes, points of interest, and real-time navigation.',
                features: ['Animated travel paths', 'Point of interest markers', 'Route optimization']
              },
              {
                icon: '💰',
                title: 'Budget Management',
                description: 'Track expenses, find deals, and stay within budget with our intelligent cost analysis.',
                features: ['Expense tracking', 'Deal finder', 'Budget alerts']
              }
            ].map((feature, index) => (
              <div key={index} data-reveal className={`group p-8 rounded-3xl bg-white/70 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 reveal-delay-${index + 1}`}>
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.features.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="w-1.5 h-1.5 bg-sky-500 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Get your perfect itinerary in just 3 simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Tell Us Your Dream', desc: 'Share your destination, dates, budget, and travel style preferences.' },
              { step: '02', title: 'AI Creates Magic', desc: 'Our AI analyzes thousands of options to craft your perfect itinerary.' },
              { step: '03', title: 'Explore & Enjoy', desc: 'Get your personalized plan with maps, bookings, and local tips.' }
            ].map((item, index) => (
              <div key={index} data-reveal className="text-center reveal-delay-1">
                <div className="relative mb-8">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-sky-500 to-amber-500 mx-auto flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                    {item.step}
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-sky-500 to-amber-500 transform translate-x-4"></div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-sky-500 to-amber-500">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of travelers who have discovered their perfect journey with our AI-powered planner.
          </p>
          <Link to="/planner" className="btn-ripple inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-sky-600 bg-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 font-semibold text-lg">
            <span>Start Planning Now</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;


