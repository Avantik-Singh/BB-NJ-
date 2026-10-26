import { create } from "zustand";
import { TransportMode } from "@/types/route";
import { FilterState, SortOption } from "@/lib/utils/filter-results";

interface SearchState {
  activeMode: TransportMode;
  setActiveMode: (mode: TransportMode) => void;

  // Train Search Criteria
  trainCriteria: {
    originStationId: string;
    destinationStationId: string;
    journeyDate: string;
    returnDate: string;
    tripType: "one-way" | "round-trip";
    passengerCount: number;
    travelClass: string;
  };
  setTrainCriteria: (criteria: Partial<SearchState["trainCriteria"]>) => void;

  // Flight Search Criteria
  flightCriteria: {
    originAirportId: string;
    destinationAirportId: string;
    journeyDate: string;
    returnDate?: string;
    multiCityLegs: Array<{
      originAirportId: string;
      destinationAirportId: string;
      journeyDate: string;
    }>;
    passengerCount: number;
    cabinClass: "ECONOMY" | "PREMIUM_ECONOMY" | "BUSINESS" | "FIRST";
    tripType: "one-way" | "round-trip" | "multi-city";
  };
  setFlightCriteria: (criteria: Partial<SearchState["flightCriteria"]>) => void;

  // Bus Search Criteria
  busCriteria: {
    originCityId: string;
    destinationCityId: string;
    journeyDate: string;
    returnDate: string;
    multiCityLegs: Array<{
      originCityId: string;
      destinationCityId: string;
      journeyDate: string;
    }>;
    tripType: "one-way" | "round-trip" | "multi-city";
    passengerCount: number;
  };
  setBusCriteria: (criteria: Partial<SearchState["busCriteria"]>) => void;

  // Search Results & Filter state
  hasSearched: boolean;
  setHasSearched: (searched: boolean) => void;
  filters: FilterState;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;

  // Prefill shortcut
  prefillSearch: (mode: TransportMode, originId: string, destinationId: string) => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  activeMode: "train",
  setActiveMode: (mode) =>
    set({
      activeMode: mode,
      hasSearched: true, // keep smooth results transition
      filters: {},
      sortBy: "recommended"
    }),

  trainCriteria: {
    originStationId: "station-ndls",
    destinationStationId: "station-bsb",
    journeyDate: "2026-10-15",
    returnDate: "",
    tripType: "one-way",
    passengerCount: 1,
    travelClass: "ALL"
  },
  setTrainCriteria: (criteria) =>
    set((state) => ({
      trainCriteria: { ...state.trainCriteria, ...criteria },
      hasSearched: true
    })),

  flightCriteria: {
    originAirportId: "airport-del",
    destinationAirportId: "airport-blr",
    journeyDate: "2026-10-16",
    returnDate: "",
    multiCityLegs: [],
    passengerCount: 1,
    cabinClass: "ECONOMY",
    tripType: "one-way"
  },
  setFlightCriteria: (criteria) =>
    set((state) => ({
      flightCriteria: { ...state.flightCriteria, ...criteria },
      hasSearched: true
    })),

  busCriteria: {
    originCityId: "city-blr",
    destinationCityId: "city-che",
    journeyDate: "2026-10-14",
    returnDate: "",
    multiCityLegs: [],
    tripType: "one-way",
    passengerCount: 1
  },
  setBusCriteria: (criteria) =>
    set((state) => ({
      busCriteria: { ...state.busCriteria, ...criteria },
      hasSearched: true
    })),

  hasSearched: true, // Default to true so users immediately see live results
  setHasSearched: (searched) => set({ hasSearched: searched }),

  filters: {},
  setFilters: (newFilters) =>
    set((state) => ({ filters: { ...state.filters, ...newFilters } })),
  resetFilters: () => set({ filters: {}, sortBy: "recommended" }),

  sortBy: "recommended",
  setSortBy: (sort) => set({ sortBy: sort }),

  prefillSearch: (mode, originId, destinationId) => {
    set((state) => {
      if (mode === "train") {
        return {
          activeMode: "train",
          hasSearched: true,
          trainCriteria: { ...state.trainCriteria, originStationId: originId, destinationStationId: destinationId }
        };
      }
      if (mode === "flight") {
        return {
          activeMode: "flight",
          hasSearched: true,
          flightCriteria: { ...state.flightCriteria, originAirportId: originId, destinationAirportId: destinationId }
        };
      }
      return {
        activeMode: "bus",
        hasSearched: true,
        busCriteria: { ...state.busCriteria, originCityId: originId, destinationCityId: destinationId }
      };
    });
  }
}));
