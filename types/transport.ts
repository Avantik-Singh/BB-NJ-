import { TransportMode } from "./route";

// ========================
// 1. Indian Railway Types
// ========================

export type TrainClass = "SL" | "3A" | "2A" | "1A" | "CC" | "EC";

export type TrainAvailabilityStatus =
  | "AVAILABLE"
  | "RAC"
  | "WAITLIST"
  | "NOT_AVAILABLE";

export interface RailwayStation {
  id: string;
  code: string;
  name: string;
  city: string;
  state: string;
}

export interface TrainClassAvailability {
  classCode: TrainClass;
  className: string;
  fare: number;
  status: TrainAvailabilityStatus;
  availableCount?: number;
  seatLayoutId?: string;
}

export interface Train {
  id: string;
  trainNumber: string;
  trainName: string;
  category: "Vande Bharat" | "Rajdhani" | "Shatabdi" | "Duronto" | "Intercity Express" | "Mail and Express";
  routeId: string;
  originStationId: string;
  destinationStationId: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  runningDays: number[];
  classes: TrainClassAvailability[];
  amenities: string[];
  demoData: true;
}

// ========================
// 2. Flight Types
// ========================

export type CabinClass =
  | "ECONOMY"
  | "PREMIUM_ECONOMY"
  | "BUSINESS"
  | "FIRST";

export interface Airport {
  id: string;
  iataCode: string;
  name: string;
  city: string;
  state?: string;
  country: string;
}

export interface FlightSegment {
  flightNumber: string;
  airlineCode: string;
  originAirportId: string;
  destinationAirportId: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
}

export interface FlightFare {
  id: string;
  cabinClass: CabinClass;
  fareFamily: string;
  baseFare: number;
  baggageAllowanceKg: number;
  refundable: boolean;
  seatSelectionIncluded: boolean;
}

export interface Flight {
  id: string;
  routeId: string;
  airlineCode: string;
  airlineName: string;
  flightNumber: string;
  originAirportId: string;
  destinationAirportId: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  stops: number;
  segmentIds?: string[];
  fares: FlightFare[];
  seatLayoutId: string;
  amenities?: string[];
  demoData: true;
}

// ========================
// 3. Bus Types
// ========================

export type BusType = "SEATER" | "SEMI_SLEEPER" | "SLEEPER";

export interface BusOperator {
  id: string;
  name: string;
  category?: string;
  description?: string;
  regions: string[];
  logoText: string;
  demoData: true;
}

export interface BoardingPoint {
  id: string;
  name: string;
  address: string;
  departureTime: string;
}

export interface DroppingPoint {
  id: string;
  name: string;
  address: string;
  arrivalTime: string;
}

export interface City {
  id: string;
  name: string;
  state: string;
  region: string;
  popularStationId?: string;
  popularAirportId?: string;
}

export interface Bus {
  id: string;
  operatorId: string;
  serviceName: string;
  routeId: string;
  originCityId: string;
  destinationCityId: string;
  busType: BusType;
  isAC: boolean;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  farePerSeat: number;
  seatLayoutId: string;
  amenities: string[];
  boardingPoints: BoardingPoint[];
  droppingPoints: DroppingPoint[];
  demoData: true;
}
