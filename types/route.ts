export type TransportMode = "train" | "flight" | "bus";

export interface Location {
  id: string;
  name: string;
  city: string;
  state?: string;
  country: string;
  latitude?: number;
  longitude?: number;
}

export interface JourneyPoint {
  id: string;
  locationId: string;
  locationName?: string;
  arrivalTime?: string;
  departureTime?: string;
  sequence: number;
}

export interface Route {
  id: string;
  transportMode: TransportMode;
  originId: string;
  destinationId: string;
  distanceKm?: number;
  estimatedDurationMinutes: number;
  operatingDays?: number[];
  intermediateStops?: JourneyPoint[];
}

export interface SearchCriteria {
  transportMode: TransportMode;
  originId: string;
  destinationId: string;
  journeyDate: string;
  passengerCount: number;
  returnDate?: string;
  travelClass?: string;
  tripType?: "one-way" | "round-trip" | "multi-city";
  multiCityLegs?: Array<{
    originId: string;
    destinationId: string;
    journeyDate: string;
  }>;
}
