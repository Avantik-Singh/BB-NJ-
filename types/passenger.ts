export interface Passenger {
  id: string;
  firstName: string;
  lastName: string;
  age?: number;
  gender?: "M" | "F" | "Other";
  email?: string;
  phone?: string;
  seatId?: string;
  seatLabel?: string;
  berthPreference?: string;
  mealPreference?: string;
}
