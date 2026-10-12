"use client";

import React, { useState } from "react";
import { ArrowUpDown, SlidersHorizontal, AlertCircle, Train, Plane, Bus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ResultsFilters } from "./results-filters";
import { TrainResultCard } from "./train-result-card";
import { FlightResultCard } from "./flight-result-card";
import { BusResultCard } from "./bus-result-card";
import { useSearchStore } from "@/store/search-store";
import { toast } from "sonner";
import { searchTrains } from "@/lib/services/train-search-service";
import { searchFlights } from "@/lib/services/flight-search-service";
import { searchBuses } from "@/lib/services/bus-search-service";
import { getStationById, getAirportById, getCityById } from "@/lib/services/route-service";
import { SortOption } from "@/lib/utils/filter-results";
import { Train as TrainType, Flight as FlightType, Bus as BusType } from "@/types/transport";

export function ResultsSection() {
  const {
    activeMode,
    setActiveMode,
    trainCriteria,
    flightCriteria,
    busCriteria,
    filters,
    resetFilters,
    sortBy,
    setSortBy
  } = useSearchStore();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Compute live search results based on activeMode
  let resultsCount = 0;
  let originLabel = "";
  let destLabel = "";
  let journeyDateLabel = "";

  let trainResults: TrainType[] = [];
  let flightResults: FlightType[] = [];
  let busResults: BusType[] = [];

  if (activeMode === "train") {
    trainResults = searchTrains({
      originStationId: trainCriteria.originStationId,
      destinationStationId: trainCriteria.destinationStationId,
      journeyDate: trainCriteria.journeyDate,
      travelClass: trainCriteria.travelClass,
      filters,
      sortBy
    });
    resultsCount = trainResults.length;
    const origin = getStationById(trainCriteria.originStationId);
    const dest = getStationById(trainCriteria.destinationStationId);
    originLabel = origin ? `${origin.city} [${origin.code}]` : "Origin";
    destLabel = dest ? `${dest.city} [${dest.code}]` : "Destination";
    journeyDateLabel = trainCriteria.journeyDate;
  } else if (activeMode === "flight") {
    flightResults = searchFlights({
      originAirportId: flightCriteria.originAirportId,
      destinationAirportId: flightCriteria.destinationAirportId,
      journeyDate: flightCriteria.journeyDate,
      cabinClass: flightCriteria.cabinClass,
      filters,
      sortBy
    });
    resultsCount = flightResults.length;
    const origin = getAirportById(flightCriteria.originAirportId);
    const dest = getAirportById(flightCriteria.destinationAirportId);
    originLabel = origin ? `${origin.city} (${origin.iataCode})` : "Origin";
    destLabel = dest ? `${dest.city} (${dest.iataCode})` : "Destination";
    journeyDateLabel = flightCriteria.journeyDate;
  } else {
    busResults = searchBuses({
      originCityId: busCriteria.originCityId,
      destinationCityId: busCriteria.destinationCityId,
      journeyDate: busCriteria.journeyDate,
      filters,
      sortBy
    });
    resultsCount = busResults.length;
    const origin = getCityById(busCriteria.originCityId);
    const dest = getCityById(busCriteria.destinationCityId);
    originLabel = origin ? origin.name : "Origin";
    destLabel = dest ? dest.name : "Destination";
    journeyDateLabel = busCriteria.journeyDate;
  }

  return (
    <section id="search-results-section" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      
      {/* Search Result Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 sm:p-5 bg-white border border-slate-200/90 rounded-2xl shadow-sm">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-extrabold text-lg sm:text-xl text-slate-900">
              {originLabel} → {destLabel}
            </span>

            {/* Interactive Transport Mode Switcher in Output Area */}
            <div className="inline-flex items-center p-1 bg-slate-100/90 rounded-xl gap-1 border border-slate-200/60">
              <button
                type="button"
                onClick={() => {
                  setActiveMode("train");
                  toast.info("Showing Trains results");
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer select-none ${
                  activeMode === "train"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                }`}
              >
                <Train className="w-3.5 h-3.5" /> Trains
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveMode("flight");
                  toast.info("Showing Flights results");
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer select-none ${
                  activeMode === "flight"
                    ? "bg-sky-600 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                }`}
              >
                <Plane className="w-3.5 h-3.5" /> Flights
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveMode("bus");
                  toast.info("Showing Buses results");
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer select-none ${
                  activeMode === "bus"
                    ? "bg-amber-500 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                }`}
              >
                <Bus className="w-3.5 h-3.5" /> Buses
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            Date: <span className="font-semibold text-slate-700">{journeyDateLabel}</span> •{" "}
            Found <strong className="text-indigo-600 font-bold">{resultsCount}</strong> available {activeMode} service(s)
          </p>
        </div>

        {/* Sort Controls & Mobile Filter Trigger */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap hidden sm:inline">Sort By:</span>
            <Select value={sortBy} onValueChange={(val) => { if (val) setSortBy(val as SortOption); }}>
              <SelectTrigger className="h-10 w-44 rounded-xl text-xs font-bold bg-slate-50 border-slate-200">
                <SelectValue placeholder="Sort option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recommended">Recommended</SelectItem>
                <SelectItem value="cheapest">Price: Lowest First</SelectItem>
                <SelectItem value="earliest">Earliest Departure</SelectItem>
                <SelectItem value="fastest">Shortest Duration</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mobile Filter Button */}
          <div className="lg:hidden">
            <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
              <SheetTrigger className="inline-flex items-center gap-2 h-10 px-3 rounded-xl text-xs font-bold border border-slate-200 bg-white hover:bg-slate-50">
                <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0 overflow-y-auto">
                <SheetHeader className="p-4 border-b">
                  <SheetTitle className="text-sm font-bold">Search Filters</SheetTitle>
                </SheetHeader>
                <div className="p-4">
                  <ResultsFilters />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Main Grid: Filters Sidebar + Results List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-4 sticky top-20">
          <ResultsFilters />
        </div>

        {/* Results List */}
        <div className="lg:col-span-8 space-y-4">
          {resultsCount === 0 ? (
            <div className="p-12 text-center bg-white border border-slate-200/90 rounded-3xl shadow-sm space-y-4">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto">
                <AlertCircle className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">No Services Found for this Selection</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                  We couldn&apos;t find any {activeMode}s matching your filter criteria on this route. Try adjusting your filters or selecting one of our popular recommended routes.
                </p>
              </div>
              <Button
                variant="outline"
                onClick={resetFilters}
                className="rounded-xl text-xs font-bold border-indigo-200 text-indigo-600 hover:bg-indigo-50"
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <>
              {activeMode === "train" &&
                trainResults.map((train) => <TrainResultCard key={train.id} train={train} />)}

              {activeMode === "flight" &&
                flightResults.map((flight) => <FlightResultCard key={flight.id} flight={flight} />)}

              {activeMode === "bus" &&
                busResults.map((bus) => <BusResultCard key={bus.id} bus={bus} />)}
            </>
          )}
        </div>

      </div>

    </section>
  );
}
