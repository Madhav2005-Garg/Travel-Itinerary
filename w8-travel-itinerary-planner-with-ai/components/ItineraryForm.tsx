import React from 'react';
import { useState } from 'react';
import { CalendarIcon, MapPinIcon, DollarSignIcon, LoadingSpinnerIcon } from './Icons';

interface ItineraryFormProps {
  onSubmit: (destination: string, duration: string, budget: string) => void;
  isLoading: boolean;
}

const ItineraryForm: React.FC<ItineraryFormProps> = ({ onSubmit, isLoading }) => {
  const [destination, setDestination] = useState('Paris, France');
  const [duration, setDuration] = useState('3');
  const [budget, setBudget] = useState('500 EUR');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination && duration && budget) {
      onSubmit(destination, duration, budget);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-1">
          Destination
        </label>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
             <MapPinIcon className="h-5 w-5 text-gray-300" />
          </div>
          <input
            type="text"
            id="destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full pl-10 pr-3 py-2 bg-gray-700 text-white border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400"
            placeholder="e.g., Paris, France"
            required
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
            Duration (days)
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <CalendarIcon className="h-5 w-5 text-gray-300" />
            </div>
            <input
              type="number"
              id="duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-gray-700 text-white border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400"
              placeholder="e.g., 3"
              min="1"
              max="10"
              required
            />
          </div>
        </div>
         <div>
          <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">
            Budget
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
               <DollarSignIcon className="h-5 w-5 text-gray-300" />
            </div>
            <input
              type="text"
              id="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-gray-700 text-white border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400"
              placeholder="e.g., 500 EUR"
              required
            />
          </div>
        </div>
      </div>
      <div>
        <button
          type="submit"
          disabled={isLoading}
          className="btn-ripple w-full mt-4 flex items-center justify-center py-3 px-4 border border-transparent shadow-lg text-lg font-semibold rounded-lg text-white bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:from-blue-300 disabled:to-teal-300 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200"
        >
          {isLoading && <LoadingSpinnerIcon />}
          {isLoading ? 'Crafting Your Trip...' : 'Generate Itinerary'}
        </button>
      </div>
    </form>
  );
};

export default ItineraryForm;