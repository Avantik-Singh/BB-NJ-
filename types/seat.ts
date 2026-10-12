export type SeatLayoutMode = "aircraft" | "train" | "bus";

export type SeatStatus = "available" | "selected" | "occupied" | "blocked";

export type SeatType =
  | "window"
  | "middle"
  | "aisle"
  | "lower_berth"
  | "middle_berth"
  | "upper_berth"
  | "side_lower_berth"
  | "side_upper_berth"
  | "sleeper_berth"
  | "premium_seat";

export interface Seat {
  id: string;
  label: string;
  row: number;
  column: number;
  deck?: "upper" | "lower";
  type: SeatType;
  status: SeatStatus;
  price: number;
  features?: string[];
  cabinClass?: string;
  coach?: string;
}

export interface SeatLayout {
  id: string;
  transportMode: SeatLayoutMode;
  name: string;
  description?: string;
  rows: number;
  columns: number;
  decks?: number;
  coachType?: string;
  seats: Seat[];
  demoData: true;
}
