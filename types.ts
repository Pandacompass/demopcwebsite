
export enum Page {
  Home = 'home',
  OverlandCross = 'overland-cross',
  Gear = 'gear',
  Expeditions = 'expeditions',
  Contact = 'contact',
  TourDetail = 'tour-detail',
  Fleet = 'fleet',
  Analysis = 'analysis',
  Process = 'process'
}

export interface GearItem {
  id: string;
  name: string;
  description: string;
  analysis: string;
  imageUrl: string;
}

export interface Vehicle {
  id: string;
  model: string;
  type: '4x4' | 'Motorcycle';
  features: string[];
  description: string;
  imageUrl: string;
}

export interface ItineraryDay {
  day: number | string;
  title: string;
  distance?: string;
  desc: string;
  imageUrl: string;
  isRestDay?: boolean;
}

export interface Tour {
  id: string;
  name: string;
  location: string;
  date: string;
  duration: string;
  price: string;
  shortDesc: string;
  totalDistance?: string;
  imageUrl: string;
  category: 'china' | 'overland';
  itinerary: ItineraryDay[];
}
