"use client";

import React from "react";
import { Train, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeatLayout, Seat } from "@/types/seat";
import { useBookingStore } from "@/store/booking-store";

interface TrainBerthMapProps {
  layout: SeatLayout;
  maxSeats: number;
}

export function TrainBerthMap({ layout, maxSeats }: TrainBerthMapProps) {
  const { selectedSeatIds, toggleSeatSelection, autoSelectSeats } = useBookingStore();

  const isChairCar = layout.coachType === "CC" || layout.coachType === "EC";

  return (
    <div className="space-y-6">
      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 p-3 bg-slate-50 border border-slate-200/80 rounded-xl text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded border border-slate-300 bg-white" />
          <span className="text-slate-600">Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded border border-indigo-600 bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold">
            ✓
          </div>
          <span className="text-slate-900 font-semibold">Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded border border-slate-200 bg-slate-200 text-slate-400 flex items-center justify-center text-[10px]">
            ✕
          </div>
          <span className="text-slate-400">Occupied</span>
        </div>
        {!isChairCar && (
          <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
            <span>LB = Lower</span> • <span>MB = Middle</span> • <span>UB = Upper</span> • <span>SL/SU = Side</span>
          </div>
        )}
      </div>

      {/* Auto-Select Toolbar */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold text-slate-700">
          Selected: <strong className="text-indigo-600">{selectedSeatIds.length}</strong> of {maxSeats} berth{maxSeats > 1 ? "s" : ""}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={autoSelectSeats}
          className="h-8 text-xs font-bold gap-1 text-indigo-600 border-indigo-200 hover:bg-indigo-50"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Auto-Pick {maxSeats} Berth{maxSeats > 1 ? "s" : ""}
        </Button>
      </div>

      {/* Railway Coach Container */}
      <div className="max-w-xl mx-auto bg-slate-100/90 border-2 border-slate-300 rounded-2xl p-5 shadow-inner">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
          <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs uppercase tracking-wider">
            <Train className="w-4 h-4" />
            <span>Coach {layout.coachType || "B1"} • {layout.name}</span>
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Indian Railways Coach
          </span>
        </div>

        {/* Seat / Berth Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {layout.seats.map((seat) => {
            const isSelected = selectedSeatIds.includes(seat.id);
            const isOccupied = seat.status === "occupied";

            return (
              <button
                key={seat.id}
                type="button"
                disabled={isOccupied}
                onClick={() => toggleSeatSelection(seat, maxSeats)}
                className={`p-3 rounded-xl border flex flex-col items-center justify-between min-h-[64px] transition-all ${
                  isOccupied
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed border-slate-200"
                    : isSelected
                    ? "bg-indigo-600 text-white border-2 border-indigo-700 shadow-md scale-105"
                    : "bg-white hover:bg-indigo-50/50 text-slate-800 border-slate-300 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-black text-sm">{seat.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                </div>

                <div className="text-[10px] uppercase font-bold tracking-tight opacity-75 mt-1">
                  {seat.type.replace("_", " ")}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-200 text-center text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
          Exit Vestibule &amp; Washrooms
        </div>
      </div>
    </div>
  );
}
