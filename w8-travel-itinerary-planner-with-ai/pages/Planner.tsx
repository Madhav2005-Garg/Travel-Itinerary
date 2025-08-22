import React, { useMemo, useState } from 'react';
import Header from '../components/Header';
import ItineraryForm from '../components/ItineraryForm';
import LoadingSpinner from '../components/LoadingSpinner';
import WelcomePlaceholder from '../components/WelcomePlaceholder';
import ItineraryDisplay from '../components/ItineraryDisplay';
import ItineraryMap from '../components/ItineraryMap';
import Timeline from '../components/Timeline';
import Confetti from '../components/Confetti';
import Chatbot from '../components/Chatbot';
import type { ItineraryPlan, MappableLocation } from '../types';
import { generateItinerary } from '../services/geminiService';

const Planner: React.FC = () => {
  const [itinerary, setItinerary] = useState<ItineraryPlan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeDay, setActiveDay] = useState<number>(1);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleGenerateItinerary = async (destination: string, duration: string, budget: string) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    try {
      const plan = await generateItinerary(destination, duration, budget);
      setItinerary(plan);
      setShowConfetti(true); // Trigger confetti when itinerary is generated
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfettiDone = () => {
    setShowConfetti(false); // Reset confetti state when animation completes
  };

  const allLocations: MappableLocation[] = useMemo(() => itinerary?.days.flatMap(day => [
    ...day.activities.map(a => ({ ...a.location, name: a.name, day: day.day })),
    ...day.dining.map(d => ({ ...d.location, name: d.name, day: day.day }))
  ]) || [], [itinerary]);

  const progress = useMemo(() => {
    // simple progress: form filled when itinerary exists
    return itinerary ? 100 : 33;
  }, [itinerary]);

  return (
    <div className="min-h-screen w-full font-sans text-gray-800 lg:flex">
      <Confetti active={showConfetti} onDone={handleConfettiDone} />
      <aside className="lg:w-[450px] xl:w-[480px] lg:flex-shrink-0 bg-white/80 dark:bg-slate-900/60 lg:border-r lg:border-gray-200/60 p-6 md:p-8 flex flex-col justify-between lg:h-[calc(100vh-4rem)] lg:sticky lg:top-16 rounded-none">
        <div className="flex-grow">
          <Header />
          <div className="mt-6">
            <div className="timeline-bar">
              <div className="timeline-fill" style={{ width: progress + '%' }} />
            </div>
          </div>
          {itinerary && (
            <div className="mt-4">
              <Timeline totalDays={itinerary.days.length} activeDay={activeDay} onSelectDay={setActiveDay} />
            </div>
          )}
          <main className="mt-6">
            <ItineraryForm onSubmit={handleGenerateItinerary} isLoading={isLoading} />
          </main>
        </div>
        <footer className="text-center py-4 text-sm text-gray-400">
          <p>Powered by Google Gemini API</p>
        </footer>
      </aside>

      <div className="flex-1 p-6 md:p-10 min-h-screen">
        {isLoading && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="globe"></div>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 animate-pulse">
              Our AI is crafting your personalized journey...
            </p>
            <p className="mt-2 text-md text-gray-500 dark:text-gray-400">
              This can take a moment. We're finding the best spots for you!
            </p>
          </div>
        )}
        {error && (
          <div className="flex items-center justify-center h-full">
            <div className="mt-8 p-6 bg-red-100 border border-red-300 text-red-800 rounded-lg max-w-lg text-center">
              <h3 className="font-bold text-lg">Oops! Something went wrong.</h3>
              <p className="mt-2">{error}</p>
            </div>
          </div>
        )}
        {itinerary && !isLoading && (
          <div className="space-y-8 max-w-7xl mx-auto">
            <div className="text-left pb-4">
              <p className="text-lg text-gray-500">Your trip to</p>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 dark:text-white handwritten">{itinerary.destination}</h2>
              <p className="text-lg text-gray-600 mt-2">{itinerary.duration} Days | Budget: {itinerary.budget}</p>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-10">
              <div className="xl:col-span-3">
                <ItineraryDisplay 
                  itinerary={itinerary}
                  activeDay={activeDay}
                  onDayHover={setActiveDay}
                />
              </div>
              <div className="xl:col-span-2">
                <div className="sticky top-24">
                  <h3 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-200">Trip Map</h3>
                  <ItineraryMap 
                    locations={allLocations}
                    activeDay={activeDay}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        {!isLoading && !itinerary && !error && (
          <WelcomePlaceholder />
        )}
      </div>
      <Chatbot />
    </div>
  );
};

export default Planner;


