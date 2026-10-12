"use client";

import React from "react";
import { Filter, RotateCcw, Sun, Sunset, Moon, Sunrise } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSearchStore } from "@/store/search-store";

export function ResultsFilters() {
  const { activeMode, filters, setFilters, resetFilters } = useSearchStore();

  const toggleTime = (timeBucket: string) => {
    const current = filters.timeOfDay || [];
    if (current.includes(timeBucket)) {
      setFilters({ timeOfDay: current.filter((t) => t !== timeBucket) });
    } else {
      setFilters({ timeOfDay: [...current, timeBucket] });
    }
  };

  const toggleCategory = (cat: string) => {
    const current = filters.categories || [];
    if (current.includes(cat)) {
      setFilters({ categories: current.filter((c) => c !== cat) });
    } else {
      setFilters({ categories: [...current, cat] });
    }
  };

  const toggleClass = (cls: string) => {
    const current = filters.classes || [];
    if (current.includes(cls)) {
      setFilters({ classes: current.filter((c) => c !== cls) });
    } else {
      setFilters({ classes: [...current, cls] });
    }
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
          <Filter className="w-4 h-4 text-indigo-600" />
          <span>Filter Results</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetFilters}
          className="h-8 text-xs text-slate-500 hover:text-indigo-600 gap-1 px-2"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </Button>
      </div>

      {/* Departure Time */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Departure Time
        </label>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {[
            { id: "morning", label: "05:00 - 12:00", name: "Morning", icon: Sunrise },
            { id: "afternoon", label: "12:00 - 17:00", name: "Afternoon", icon: Sun },
            { id: "evening", label: "17:00 - 22:00", name: "Evening", icon: Sunset },
            { id: "night", label: "22:00 - 05:00", name: "Night", icon: Moon }
          ].map((item) => {
            const isSelected = (filters.timeOfDay || []).includes(item.id);
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleTime(item.id)}
                className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all ${
                  isSelected
                    ? "border-indigo-600 bg-indigo-50/80 text-indigo-700 font-bold"
                    : "border-slate-200 bg-slate-50/50 hover:bg-slate-100 text-slate-600"
                }`}
              >
                <Icon className="w-4 h-4 mb-1 text-slate-500" />
                <span className="font-semibold">{item.name}</span>
                <span className="text-[10px] text-slate-400 font-normal">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode Specific Filters */}
      {activeMode === "train" && (
        <>
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Train Type
            </label>
            <div className="flex flex-wrap gap-1.5">
              {["Vande Bharat", "Rajdhani", "Shatabdi", "Duronto", "Intercity Express", "Mail and Express"].map(
                (cat) => {
                  const isSelected = (filters.categories || []).includes(cat);
                  return (
                    <Badge
                      key={cat}
                      variant={isSelected ? "default" : "outline"}
                      onClick={() => toggleCategory(cat)}
                      className={`cursor-pointer px-2.5 py-1 text-xs rounded-lg transition-colors ${
                        isSelected
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "text-slate-600 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {cat}
                    </Badge>
                  );
                }
              )}
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Travel Class
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {["CC", "EC", "3A", "2A", "1A", "SL"].map((cls) => {
                const isSelected = (filters.classes || []).includes(cls);
                return (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => toggleClass(cls)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-colors ${
                      isSelected
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {cls}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {activeMode === "flight" && (
        <div className="space-y-2.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Stops
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                const current = filters.stops || [];
                const updated = current.includes(0) ? current.filter((s) => s !== 0) : [...current, 0];
                setFilters({ stops: updated });
              }}
              className={`p-2 rounded-xl border font-bold text-center ${
                (filters.stops || []).includes(0)
                  ? "border-sky-600 bg-sky-50 text-sky-700"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              Non-Stop Only
            </button>
            <button
              type="button"
              onClick={() => {
                const current = filters.stops || [];
                const updated = current.includes(1) ? current.filter((s) => s !== 1) : [...current, 1];
                setFilters({ stops: updated });
              }}
              className={`p-2 rounded-xl border font-bold text-center ${
                (filters.stops || []).includes(1)
                  ? "border-sky-600 bg-sky-50 text-sky-700"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              1 Stop
            </button>
          </div>
        </div>
      )}

      {activeMode === "bus" && (
        <div className="space-y-2.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Bus Features
          </label>
          <div className="space-y-2 text-xs">
            <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
              <input
                type="checkbox"
                checked={filters.acOnly || false}
                onChange={(e) => setFilters({ acOnly: e.target.checked })}
                className="rounded text-amber-500 focus:ring-amber-400"
              />
              Air Conditioned (AC) Only
            </label>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["SLEEPER", "SEMI_SLEEPER", "SEATER"].map((type) => {
                const isSelected = (filters.categories || []).includes(type);
                return (
                  <Badge
                    key={type}
                    variant={isSelected ? "default" : "outline"}
                    onClick={() => toggleCategory(type)}
                    className={`cursor-pointer text-xs rounded-lg ${
                      isSelected
                        ? "bg-amber-500 text-white border-amber-500"
                        : "text-slate-600 border-slate-200"
                    }`}
                  >
                    {type.replace("_", " ")}
                  </Badge>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
