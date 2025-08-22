export interface Location {
  lat: number;
  lng: number;
}

export interface Activity {
  name: string;
  description: string;
  estimated_cost: string;
  location: Location;
}

export interface DiningOption {
  name: string;
  cuisine: string;
  price_range: string;
  location: Location;
}

export interface DayPlan {
  day: number;
  summary: string;
  activities: Activity[];
  dining: DiningOption[];
}

export interface ItineraryPlan {
  destination: string;
  duration: number;
  budget: string;
  days: DayPlan[];
}

export interface MappableLocation extends Location {
  name:string;
  day: number;
}