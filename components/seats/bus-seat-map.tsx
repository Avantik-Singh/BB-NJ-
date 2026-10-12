"use client";

import React, { useState } from "react";
import { Bus, Check, Disc, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeatLayout, Seat } from "@/types/seat";
import { useBookingStore } from "@/store/booking-store";
import { formatCurrency } from "@/lib/utils/format-currency";

interface BusSeatMapProps {
  layout: SeatLayout;
  maxSeats: number;
}

export function BusSeatMap({ layout, maxSeats }: BusSeatMapProps) {
  const { selectedSeatIds, toggleSeatSelection, autoSelectSeats } = useBookingStore();
  const [activeDeck, setActiveDeck] = useState<"lower" | "upper">("lower");

  const hasDecks = (layout.decks || 1) > 1;

  // Filter seats based on activeDeck if multi-deck
  const displayedSeats = hasDecks
    ? layout.seats.filter((s) => (s.deck || "lower") === activeDeck)
    : layout.seats;

  // Group by rows
  const rowNumbers = Array.from(new Set(displayedSeats.map((s) => s.row))).sort((a, b) => a - b);

  return (
    <div className="space-y-6">
      {/* Legend & Deck Switcher */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-200/80 rounded-xl text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded border border-slate-300 bg-white" />
            <span className="text-slate-600">Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded border border-amber-500 bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold">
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
        </div>

        {/* Deck Switcher for Sleepers */}
        {hasDecks && (
          <div className="flex items-center p-1 bg-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveDeck("lower")}
              className={`px-3 py-1 rounded-md font-bold text-xs transition-colors ${
                activeDeck === "lower" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
              }`}
            >
              Lower Deck
            </button>
            <button
              type="button"
              onClick={() => setActiveDeck("upper")}
              className={`px-3 py-1 rounded-md font-bold text-xs transition-colors ${
                activeDeck === "upper" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
              }`}
            >
              Upper Deck
            </button>
          </div>
        )}
      </div>

      {/* Auto-Select Toolbar */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold text-slate-700">
          Selected: <strong className="text-amber-600">{selectedSeatIds.length}</strong> of {maxSeats} seat{maxSeats > 1 ? "s" : ""}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={autoSelectSeats}
          className="h-8 text-xs font-bold gap-1 text-amber-700 border-amber-300 hover:bg-amber-50"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Auto-Pick {maxSeats} Seat{maxSeats > 1 ? "s" : ""}
        </Button>
      </div>

      {/* Bus Cabin Frame */}
      <div className="max-w-xs mx-auto bg-slate-100/90 border-2 border-slate-300 rounded-3xl p-5 shadow-inner">
        
        {/* Front Cabin & Driver Wheel */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
          <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
            Entry Door
          </span>
          <div className="flex items-center gap-1.5 bg-slate-200 text-slate-700 px-2.5 py-1 rounded-lg text-xs font-bold">
            <Disc className="w-4 h-4 animate-spin-slow" />
            <span>Driver</span>
          </div>
        </div>

        {/* Seats Container */}
        <div className="space-y-3">
          {rowNumbers.map((rowNum) => {
            const seatsInRow = displayedSeats.filter((s) => s.row === rowNum);
            const isSleeper = seatsInRow.some((s) => s.type === "sleeper_berth");

            return (
              <div key={rowNum} className="flex items-center justify-between gap-2">
                {seatsInRow.map((seat) => {
                  const isSelected = selectedSeatIds.includes(seat.id);
                  const isOccupied = seat.status === "occupied";

                  return (
                    <button
                      key={seat.id}
                      type="button"
                      disabled={isOccupied}
                      onClick={() => toggleSeatSelection(seat, maxSeats)}
                      title={`${seat.label} (${seat.type}) - ${seat.price ? formatCurrency(seat.price) : "Standard"}`}
                      className={`relative flex flex-col items-center justify-center font-bold text-xs transition-all ${
                        isSleeper ? "h-14 flex-1 rounded-xl" : "w-10 h-10 rounded-xl"
                      } ${
                        isOccupied
                          ? "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-200"
                          : isSelected
                          ? "bg-amber-500 text-white border-2 border-amber-600 shadow-md scale-105"
                          : "bg-white hover:bg-amber-50/50 text-slate-800 border border-slate-300 shadow-sm"
                      }`}
                    >
                      <span>{seat.label}</span>
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Rear of Bus */}
        <div className="mt-6 pt-3 border-t border-slate-200 text-center text-[10px] font-bold uppercase text-slate-400">
          Rear Windshield
        </div>
      </div>
    </div>
  );
}
