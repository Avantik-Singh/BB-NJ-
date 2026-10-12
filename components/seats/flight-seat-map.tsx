"use client";

import React from "react";
import { Plane, Check, Ban, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeatLayout, Seat } from "@/types/seat";
import { useBookingStore } from "@/store/booking-store";
import { formatCurrency } from "@/lib/utils/format-currency";

interface FlightSeatMapProps {
  layout: SeatLayout;
  maxSeats: number;
}

export function FlightSeatMap({ layout, maxSeats }: FlightSeatMapProps) {
  const { selectedSeatIds, toggleSeatSelection, autoSelectSeats } = useBookingStore();

  // Group seats by row
  const rowNumbers = Array.from(new Set(layout.seats.map((s) => s.row))).sort((a, b) => a - b);

  return (
    <div className="space-y-6">
      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 p-3 bg-slate-50 border border-slate-200/80 rounded-xl text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded border border-slate-300 bg-white" />
          <span className="text-slate-600">Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded border border-sky-600 bg-sky-600 text-white flex items-center justify-center text-[10px] font-bold">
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
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded border border-amber-300 bg-amber-50" />
          <span className="text-amber-700">Extra Legroom</span>
        </div>
      </div>

      {/* Auto-Select Toolbar */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold text-slate-700">
          Selected: <strong className="text-sky-600">{selectedSeatIds.length}</strong> of {maxSeats} seat{maxSeats > 1 ? "s" : ""}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={autoSelectSeats}
          className="h-8 text-xs font-bold gap-1 text-sky-600 border-sky-200 hover:bg-sky-50"
        >
          <Sparkles className="w-3.5 h-3.5 text-sky-500" /> Auto-Pick {maxSeats} Seat{maxSeats > 1 ? "s" : ""}
        </Button>
      </div>

      {/* Aircraft Fuselage Frame */}
      <div className="relative max-w-md mx-auto bg-slate-100/90 border-2 border-slate-300/80 rounded-t-full rounded-b-3xl p-6 pt-12 shadow-inner">
        
        {/* Cockpit Indicator */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="w-16 h-8 bg-slate-300 rounded-t-full flex items-center justify-center text-slate-500">
            <Plane className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mt-1">
            Cockpit / Front
          </span>
        </div>

        {/* Column Labels */}
        <div className="grid grid-cols-7 gap-1 text-center font-bold text-xs text-slate-400 mb-3 px-2">
          <span>A</span>
          <span>B</span>
          <span>C</span>
          <span className="text-[10px] uppercase font-normal">Aisle</span>
          <span>D</span>
          <span>E</span>
          <span>F</span>
        </div>

        {/* Seat Rows Grid */}
        <div className="space-y-2.5">
          {rowNumbers.map((rowNum) => {
            const seatsInRow = layout.seats.filter((s) => s.row === rowNum);
            const leftSeats = seatsInRow.filter((s) => s.column <= 3);
            const rightSeats = seatsInRow.filter((s) => s.column > 3);

            return (
              <div key={rowNum} className="flex items-center justify-between gap-1">
                {/* Left side (A, B, C) */}
                <div className="flex items-center gap-1.5">
                  {leftSeats.map((seat) => {
                    const isSelected = selectedSeatIds.includes(seat.id);
                    const isOccupied = seat.status === "occupied";
                    const isPremium = (seat.price || 0) > 0;

                    return (
                      <button
                        key={seat.id}
                        type="button"
                        disabled={isOccupied}
                        onClick={() => toggleSeatSelection(seat, maxSeats)}
                        title={`${seat.label} - ${seat.type} (${seat.price ? formatCurrency(seat.price) : "Free"})`}
                        className={`relative w-8 h-9 rounded-lg flex flex-col items-center justify-center font-bold text-[11px] transition-all ${
                          isOccupied
                            ? "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-200"
                            : isSelected
                            ? "bg-sky-600 text-white border-2 border-sky-700 shadow-md scale-105"
                            : isPremium
                            ? "bg-amber-50 hover:bg-amber-100 text-slate-800 border border-amber-300"
                            : "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 shadow-sm"
                        }`}
                      >
                        <span>{seat.label.replace(String(rowNum), "")}</span>
                        {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>

                {/* Aisle Number */}
                <div className="w-7 text-center font-bold text-xs text-slate-400">
                  {rowNum}
                </div>

                {/* Right side (D, E, F) */}
                <div className="flex items-center gap-1.5">
                  {rightSeats.map((seat) => {
                    const isSelected = selectedSeatIds.includes(seat.id);
                    const isOccupied = seat.status === "occupied";
                    const isPremium = (seat.price || 0) > 0;

                    return (
                      <button
                        key={seat.id}
                        type="button"
                        disabled={isOccupied}
                        onClick={() => toggleSeatSelection(seat, maxSeats)}
                        title={`${seat.label} - ${seat.type} (${seat.price ? formatCurrency(seat.price) : "Free"})`}
                        className={`relative w-8 h-9 rounded-lg flex flex-col items-center justify-center font-bold text-[11px] transition-all ${
                          isOccupied
                            ? "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-200"
                            : isSelected
                            ? "bg-sky-600 text-white border-2 border-sky-700 shadow-md scale-105"
                            : isPremium
                            ? "bg-amber-50 hover:bg-amber-100 text-slate-800 border border-amber-300"
                            : "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 shadow-sm"
                        }`}
                      >
                        <span>{seat.label.replace(String(rowNum), "")}</span>
                        {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Galley / Rear */}
        <div className="mt-8 pt-4 border-t border-slate-200 text-center">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Rear Galley &amp; Lavatories
          </span>
        </div>
      </div>
    </div>
  );
}
