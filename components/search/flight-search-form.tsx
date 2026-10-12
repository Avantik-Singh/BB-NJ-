"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeftRight, Calendar, Users, Plane, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSearchStore } from "@/store/search-store";
import { airports } from "@/lib/services/route-service";
import { toast } from "sonner";

export function FlightSearchForm() {
  const { flightCriteria, setFlightCriteria, setHasSearched } = useSearchStore();
  const [minDate, setMinDate] = useState<string>("2026-01-01");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  const handleSwap = () => {
    setFlightCriteria({
      originAirportId: flightCriteria.destinationAirportId,
      destinationAirportId: flightCriteria.originAirportId
    });
    toast.info("Swapped departure and destination airports");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    toast.success("Searched live airline flights & airfares!");
    const resultsElem = document.getElementById("search-results-section");
    if (resultsElem) {
      resultsElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <form onSubmit={handleSearch} className="space-y-4">
      {/* Trip Type Toggle */}
      <div className="flex items-center gap-4 text-xs font-semibold">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="tripType"
            checked={flightCriteria.tripType === "one-way"}
            onChange={() => setFlightCriteria({ tripType: "one-way" })}
            className="text-indigo-600 focus:ring-indigo-500"
          />
          <span className={flightCriteria.tripType === "one-way" ? "text-indigo-700 font-bold" : "text-slate-600"}>
            One Way
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="tripType"
            checked={flightCriteria.tripType === "round-trip"}
            onChange={() => setFlightCriteria({ tripType: "round-trip" })}
            className="text-indigo-600 focus:ring-indigo-500"
          />
          <span className={flightCriteria.tripType === "round-trip" ? "text-indigo-700 font-bold" : "text-slate-600"}>
            Round Trip
          </span>
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
        
        {/* Origin Airport */}
        <div className="lg:col-span-3 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Plane className="w-3.5 h-3.5 text-sky-600" /> Origin Airport
          </Label>
          <Select
            value={flightCriteria.originAirportId}
            onValueChange={(val) => {
              if (val) setFlightCriteria({ originAirportId: val });
            }}
          >
            <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 hover:bg-slate-50 text-left font-semibold">
              <SelectValue placeholder="Select Departure Airport" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {airports.map((ap) => (
                <SelectItem key={ap.id} value={ap.id}>
                  <span className="font-bold text-sky-700 mr-2">[{ap.iataCode}]</span>
                  <span className="font-medium text-slate-900">{ap.city}</span>
                  <span className="text-xs text-slate-500 ml-1.5">({ap.name.replace(" International Airport", "")})</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Swap Button */}
        <div className="lg:col-span-1 flex justify-center pb-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleSwap}
            className="h-10 w-10 rounded-full border-slate-200 bg-white hover:bg-sky-50 hover:text-sky-600 shadow-sm transition-transform active:rotate-180 duration-300"
            title="Swap Airports"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Destination Airport */}
        <div className="lg:col-span-3 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Plane className="w-3.5 h-3.5 text-sky-600" /> Destination Airport
          </Label>
          <Select
            value={flightCriteria.destinationAirportId}
            onValueChange={(val) => {
              if (val) setFlightCriteria({ destinationAirportId: val });
            }}
          >
            <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 hover:bg-slate-50 text-left font-semibold">
              <SelectValue placeholder="Select Arrival Airport" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {airports.map((ap) => (
                <SelectItem key={ap.id} value={ap.id}>
                  <span className="font-bold text-sky-700 mr-2">[{ap.iataCode}]</span>
                  <span className="font-medium text-slate-900">{ap.city}</span>
                  <span className="text-xs text-slate-500 ml-1.5">({ap.name.replace(" International Airport", "")})</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Departure Date */}
        <div className="lg:col-span-2 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-sky-600" /> Departure Date
          </Label>
          <input
            type="date"
            value={flightCriteria.journeyDate}
            min={minDate}
            onChange={(e) => setFlightCriteria({ journeyDate: e.target.value })}
            className="w-full h-14 px-3.5 rounded-2xl bg-slate-50/80 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          />
        </div>

        {/* Cabin Class & Passengers */}
        <div className="lg:col-span-2 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-sky-600" /> Cabin / Travelers
          </Label>
          <div className="grid grid-cols-2 gap-1.5">
            <Select
              value={flightCriteria.cabinClass}
              onValueChange={(val) => {
                if (val) setFlightCriteria({ cabinClass: val as "ECONOMY" | "PREMIUM_ECONOMY" | "BUSINESS" | "FIRST" });
              }}
            >
              <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-xs font-bold">
                <SelectValue placeholder="Cabin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ECONOMY">Economy</SelectItem>
                <SelectItem value="PREMIUM_ECONOMY">Premium Eco</SelectItem>
                <SelectItem value="BUSINESS">Business</SelectItem>
                <SelectItem value="FIRST">First Class</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={String(flightCriteria.passengerCount)}
              onValueChange={(val) => {
                if (val) setFlightCriteria({ passengerCount: Number(val) });
              }}
            >
              <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-xs font-bold">
                <SelectValue placeholder="Passengers" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <SelectItem key={num} value={String(num)}>
                    {num} {num === 1 ? "Pax" : "Pax"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Submit Button */}
        <div className="lg:col-span-1">
          <Button
            type="submit"
            className="w-full h-14 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-base shadow-lg shadow-sky-600/25 active:scale-95 transition-transform"
          >
            <Search className="w-5 h-5" />
          </Button>
        </div>

      </div>

      {/* Popular Flight Suggestions */}
      <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-slate-500">
        <span className="font-semibold text-slate-600">Top Flights:</span>
        {[
          { label: "Delhi [DEL] → Bengaluru [BLR]", from: "airport-del", to: "airport-blr" },
          { label: "Mumbai [BOM] → Goa [GOI]", from: "airport-bom", to: "airport-goi" },
          { label: "Delhi [DEL] → Dubai [DXB]", from: "airport-del", to: "airport-dxb" },
          { label: "Bengaluru [BLR] → Singapore [SIN]", from: "airport-blr", to: "airport-sin" }
        ].map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setFlightCriteria({ originAirportId: item.from, destinationAirportId: item.to });
              setHasSearched(true);
              toast.info(`Selected ${item.label}`);
            }}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-50 hover:text-sky-600 border border-slate-200/80 transition-colors"
          >
            {item.label}
          </button>
        ))}
      </div>
    </form>
  );
}
