export type SortOption = "cheapest" | "earliest" | "fastest" | "recommended";

export interface FilterState {
  priceMax?: number;
  timeOfDay?: string[]; // "morning", "afternoon", "evening", "night"
  categories?: string[]; // e.g. "Vande Bharat", "Rajdhani" or "AC", "Non-AC" or stops
  acOnly?: boolean;
  stops?: number[];
  operators?: string[];
  classes?: string[];
}

export function getTimeOfDayBucket(timeStr: string): "morning" | "afternoon" | "evening" | "night" {
  const hour = parseInt(timeStr.split(":")[0], 10);
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 22) return "evening";
  return "night";
}
