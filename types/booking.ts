import { TransportMode } from "./route";
import { Passenger } from "./passenger";

export type BookingStep =
  | "results"
  | "seats"
  | "passengers"
  | "review"
  | "confirmation";

export type BookingStatus = "confirmed" | "pending" | "cancelled";

export interface FareBreakdown {
  baseFare: number;
  passengerCount: number;
  taxes: number;
  serviceFee: number;
  extrasTotal: number;
  discount: number;
  totalAmount: number;
  currency: "INR";
}

export interface BookingExtra {
  id: string;
  name: string;
  price: number;
  category: "meal" | "baggage" | "insurance" | "cancellation_protect";
  description?: string;
}

export interface Booking {
  id: string;
  bookingReference: string;
  transportMode: TransportMode;
  serviceId: string;
  serviceName: string;
  serviceNumber?: string;
  operatorName?: string;
  routeId: string;
  originName: string;
  originCode?: string;
  destinationName: string;
  destinationCode?: string;
  departureTime: string;
  arrivalTime: string;
  journeyDate: string;
  returnDate?: string;
  travelClass?: string;
  passengerCount: number;
  passengers: Passenger[];
  passengerIds: string[];
  selectedSeatIds: string[];
  selectedSeatLabels: string[];
  boardingPointId?: string;
  boardingPointName?: string;
  droppingPointId?: string;
  droppingPointName?: string;
  selectedExtras: BookingExtra[];
  fare: FareBreakdown;
  status: BookingStatus;
  createdAt: string;
  demoData: true;
}
