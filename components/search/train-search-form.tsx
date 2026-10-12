"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeftRight, Calendar, Users, Train, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSearchStore } from "@/store/search-store";
import { stations } from "@/lib/services/route-service";
import { toast } from "sonner";

export function TrainSearchForm() {
  const { trainCriteria, setTrainCriteria, setHasSearched } = useSearchStore();
  const [minDate, setMinDate] = useState<string>("2026-01-01");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  const handleSwap = () => {
    setTrainCriteria({
      originStationId: trainCriteria.destinationStationId,
      destinationStationId: trainCriteria.originStationId
    });
    toast.info("Swapped departure and destination stations");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    toast.success("Searched live Indian Railways schedules!");
    const resultsElem = document.getElementById("search-results-section");
    if (resultsElem) {
      resultsElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <form onSubmit={handleSearch} className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
        
        {/* Origin Station */}
        <div className="lg:col-span-3 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Train className="w-3.5 h-3.5 text-indigo-600" /> From Station
          </Label>
          <Select
            value={trainCriteria.originStationId}
            onValueChange={(val) => {
              if (val) setTrainCriteria({ originStationId: val });
            }}
          >
            <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 hover:bg-slate-50 text-left font-semibold">
              <SelectValue placeholder="Select Departure Station" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {stations.map((st) => (
                <SelectItem key={st.id} value={st.id}>
                  <span className="font-bold text-indigo-700 mr-2">[{st.code}]</span>
                  <span className="font-medium text-slate-900">{st.city}</span>
                  <span className="text-xs text-slate-500 ml-1.5">({st.name.replace(" Railway Station", "")})</span>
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
            className="h-10 w-10 rounded-full border-slate-200 bg-white hover:bg-indigo-50 hover:text-indigo-600 shadow-sm transition-transform active:rotate-180 duration-300"
            title="Swap Stations"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Destination Station */}
        <div className="lg:col-span-3 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Train className="w-3.5 h-3.5 text-indigo-600" /> To Station
          </Label>
          <Select
            value={trainCriteria.destinationStationId}
            onValueChange={(val) => {
              if (val) setTrainCriteria({ destinationStationId: val });
            }}
          >
            <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 hover:bg-slate-50 text-left font-semibold">
              <SelectValue placeholder="Select Destination Station" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {stations.map((st) => (
                <SelectItem key={st.id} value={st.id}>
                  <span className="font-bold text-indigo-700 mr-2">[{st.code}]</span>
                  <span className="font-medium text-slate-900">{st.city}</span>
                  <span className="text-xs text-slate-500 ml-1.5">({st.name.replace(" Railway Station", "")})</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Journey Date */}
        <div className="lg:col-span-2 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-indigo-600" /> Date
          </Label>
          <div className="relative">
            <input
              type="date"
              value={trainCriteria.journeyDate}
              min={minDate}
              onChange={(e) => setTrainCriteria({ journeyDate: e.target.value })}
              className="w-full h-14 px-3.5 rounded-2xl bg-slate-50/80 border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Class Selection & Passengers */}
        <div className="lg:col-span-2 space-y-1.5">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-indigo-600" /> Class / Travelers
          </Label>
          <div className="grid grid-cols-2 gap-1.5">
            <Select
              value={trainCriteria.travelClass}
              onValueChange={(val) => {
                if (val) setTrainCriteria({ travelClass: val });
              }}
            >
              <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-xs font-bold">
                <SelectValue placeholder="Class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Classes</SelectItem>
                <SelectItem value="CC">AC Chair Car (CC)</SelectItem>
                <SelectItem value="EC">Exec. Chair (EC)</SelectItem>
                <SelectItem value="3A">AC 3 Tier (3A)</SelectItem>
                <SelectItem value="2A">AC 2 Tier (2A)</SelectItem>
                <SelectItem value="1A">AC First (1A)</SelectItem>
                <SelectItem value="SL">Sleeper (SL)</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={String(trainCriteria.passengerCount)}
              onValueChange={(val) => {
                if (val) setTrainCriteria({ passengerCount: Number(val) });
              }}
            >
              <SelectTrigger className="h-14 rounded-2xl bg-slate-50/80 border-slate-200 text-xs font-bold">
                <SelectValue placeholder="Passengers" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <SelectItem key={num} value={String(num)}>
                    {num} {num === 1 ? "Adult" : "Adults"}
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
            className="w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-600/25 active:scale-95 transition-transform"
          >
            <Search className="w-5 h-5" />
          </Button>
        </div>

      </div>

      {/* Popular Quick Suggestions */}
      <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-slate-500">
        <span className="font-semibold text-slate-600">Popular Routes:</span>
        {[
          { label: "New Delhi → Varanasi (Vande Bharat)", from: "station-ndls", to: "station-bsb" },
          { label: "Delhi → Mumbai Central (Rajdhani)", from: "station-ndls", to: "station-mmct" },
          { label: "Bengaluru → Chennai (Shatabdi)", from: "station-sbc", to: "station-mas" },
          { label: "Mumbai → Ahmedabad", from: "station-mmct", to: "station-adi" }
        ].map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setTrainCriteria({ originStationId: item.from, destinationStationId: item.to });
              setHasSearched(true);
              toast.info(`Selected ${item.label}`);
            }}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200/80 transition-colors"
          >
            {item.label}
          </button>
        ))}
      </div>
    </form>
  );
}
