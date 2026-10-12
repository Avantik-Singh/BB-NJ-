"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeftRight, Calendar, Users, Bus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSearchStore } from "@/store/search-store";
import { cities } from "@/lib/services/route-service";
import { toast } from "sonner";

export function BusSearchForm() {
  const { busCriteria, setBusCriteria, setHasSearched } = useSearchStore();
  const [minDate, setMinDate] = useState<string>("2026-01-01");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  const handleSwap = () => {
    setBusCriteria({
      originCityId: busCriteria.destinationCityId,
      destinationCityId: busCriteria.originCityId
    });
    toast.info("Swapped departure and destination cities");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    toast.success("Searched live intercity bus routes!");
    const resultsElem = document.getElementById("search-results-section");
    if (resultsElem) {
      resultsElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <form onSubmit={handleSearch} className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
        
        {/* Origin City */}
        <div className="lg:col-span-4 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Bus className="w-3.5 h-3.5 text-amber-600" /> Origin City
          </Label>
          <Select
            value={busCriteria.originCityId}
            onValueChange={(val) => {
              if (val) setBusCriteria({ originCityId: val });
            }}
          >
            <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 hover:bg-slate-50 text-left font-semibold">
              <SelectValue placeholder="Select Departure City" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {cities.map((city) => (
                <SelectItem key={city.id} value={city.id}>
                  <span className="font-bold text-slate-900 mr-2">{city.name}</span>
                  <span className="text-xs text-slate-500">({city.state})</span>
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
            className="h-10 w-10 rounded-full border-slate-200 bg-white hover:bg-amber-50 hover:text-amber-600 shadow-sm transition-transform active:rotate-180 duration-300"
            title="Swap Cities"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Destination City */}
        <div className="lg:col-span-3 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Bus className="w-3.5 h-3.5 text-amber-600" /> Destination City
          </Label>
          <Select
            value={busCriteria.destinationCityId}
            onValueChange={(val) => {
              if (val) setBusCriteria({ destinationCityId: val });
            }}
          >
            <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 hover:bg-slate-50 text-left font-semibold">
              <SelectValue placeholder="Select Arrival City" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {cities.map((city) => (
                <SelectItem key={city.id} value={city.id}>
                  <span className="font-bold text-slate-900 mr-2">{city.name}</span>
                  <span className="text-xs text-slate-500">({city.state})</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Journey Date */}
        <div className="lg:col-span-2 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-600" /> Date
          </Label>
          <input
            type="date"
            value={busCriteria.journeyDate}
            min={minDate}
            onChange={(e) => setBusCriteria({ journeyDate: e.target.value })}
            className="w-full h-14 px-3.5 rounded-2xl bg-slate-50/80 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>

        {/* Travelers */}
        <div className="lg:col-span-1 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-amber-600" /> Seats
          </Label>
          <Select
            value={String(busCriteria.passengerCount)}
            onValueChange={(val) => {
              if (val) setBusCriteria({ passengerCount: Number(val) });
            }}
          >
            <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-xs font-bold">
              <SelectValue placeholder="Seats" />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <SelectItem key={num} value={String(num)}>
                  {num} {num === 1 ? "Seat" : "Seats"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Submit Button */}
        <div className="lg:col-span-1">
          <Button
            type="submit"
            className="w-full h-14 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-base shadow-lg shadow-amber-500/25 active:scale-95 transition-transform"
          >
            <Search className="w-5 h-5" />
          </Button>
        </div>

      </div>

      {/* Popular Bus Routes */}
      <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-slate-500">
        <span className="font-semibold text-slate-600">Popular Bus Routes:</span>
        {[
          { label: "Bengaluru → Chennai (Volvo)", from: "city-blr", to: "city-che" },
          { label: "Mumbai → Pune (Expressway)", from: "city-bom", to: "city-pune" },
          { label: "Delhi → Manali (Snow Line)", from: "city-del", to: "city-mnl" },
          { label: "Bengaluru → Goa (Sleeper)", from: "city-blr", to: "city-goa" }
        ].map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setBusCriteria({ originCityId: item.from, destinationCityId: item.to });
              setHasSearched(true);
              toast.info(`Selected ${item.label}`);
            }}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-amber-50 hover:text-amber-700 border border-slate-200/80 transition-colors"
          >
            {item.label}
          </button>
        ))}
      </div>
    </form>
  );
}
