import seatLayoutsData from "@/lib/mock-data/seat-layouts.json";
import { SeatLayout, Seat } from "@/types/seat";

export const allSeatLayouts: SeatLayout[] = seatLayoutsData as SeatLayout[];

export function getSeatLayoutById(layoutId: string): SeatLayout | undefined {
  const layout = allSeatLayouts.find((l) => l.id === layoutId);
  if (!layout) return undefined;

  // Return a cloned layout copy so that runtime changes do not mutate global data
  return JSON.parse(JSON.stringify(layout));
}

export function getSelectedSeatsSummary(layout: SeatLayout, selectedSeatIds: string[]): Seat[] {
  return layout.seats.filter((s) => selectedSeatIds.includes(s.id));
}
