"use client";

import React, { useState } from "react";
import { Plane, Clock, ArrowRight, Luggage, ShieldAlert, Check, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Flight, FlightFare } from "@/types/transport";
import { getAirportById } from "@/lib/services/route-service";
import { formatCurrency, formatDuration } from "@/lib/utils/format-currency";
import { useBookingStore } from "@/store/booking-store";
import { useSearchStore } from "@/store/search-store";

interface FlightResultCardProps {
  flight: Flight;
}

export function FlightResultCard({ flight }: FlightResultCardProps) {
  const { flightCriteria } = useSearchStore();
  const { startBooking } = useBookingStore();

  const [selectedFare, setSelectedFare] = useState<FlightFare>(
    flight.fares[0] || null
  );

  const originAirport = getAirportById(flight.originAirportId);
  const destAirport = getAirportById(flight.destinationAirportId);

  const handleBook = () => {
    if (!selectedFare) return;

    startBooking({
      transportMode: "flight",
      service: flight,
      selectedClassOrFamily: `${selectedFare.cabinClass} (${selectedFare.fareFamily})`,
      baseFare: selectedFare.baseFare,
      seatLayoutId: flight.seatLayoutId,
      passengerCount: flightCriteria.passengerCount
    });
  };

  const getAirlineColor = (code: string) => {
    switch (code) {
      case "6E": return "bg-blue-600 text-white";
      case "AI": return "bg-rose-600 text-white";
      case "UK": return "bg-purple-900 text-white";
      case "QP": return "bg-orange-500 text-white";
      case "BB": return "bg-indigo-600 text-white";
      default: return "bg-slate-800 text-white";
    }
  };

  return (
    <Card className="border border-slate-200/90 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden">
      <CardContent className="p-5 sm:p-6 space-y-5">
        
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs ${getAirlineColor(flight.airlineCode)}`}>
              {flight.airlineCode}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-tight">
                  {flight.airlineName}
                </h3>
                <span className="font-bold text-xs text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md">
                  {flight.flightNumber}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Airbus A320 / Boeing 737 • Web Check-in Available</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs font-bold text-sky-700 border-sky-200 bg-sky-50">
              {flight.stops === 0 ? "Non-Stop" : `${flight.stops} Stop`}
            </Badge>
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          
          {/* Departure */}
          <div className="sm:col-span-4">
            <div className="text-2xl font-black text-slate-900 tracking-tight">{flight.departureTime}</div>
            <div className="font-bold text-sm text-slate-800">{originAirport?.city || "Departure"}</div>
            <div className="text-xs text-slate-500 truncate">{originAirport?.iataCode} - {originAirport?.name}</div>
          </div>

          {/* Duration Line */}
          <div className="sm:col-span-4 flex flex-col items-center justify-center px-2">
            <span className="text-xs font-semibold text-slate-500 mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" /> {formatDuration(flight.durationMinutes)}
            </span>
            <div className="w-full flex items-center gap-1">
              <div className="w-2 h-2 rounded-full border-2 border-sky-600 bg-white" />
              <div className="flex-1 h-0.5 bg-gradient-to-r from-sky-500 via-slate-300 to-sky-500 relative">
                <div className="absolute left-1/2 -top-1.5 -translate-x-1/2 bg-white px-1">
                  <Plane className="w-3 h-3 text-sky-600" />
                </div>
              </div>
              <div className="w-2 h-2 rounded-full border-2 border-sky-600 bg-sky-600" />
            </div>
            <span className="text-[10px] text-sky-600 font-bold mt-1">Direct Aerial Corridor</span>
          </div>

          {/* Arrival */}
          <div className="sm:col-span-4 sm:text-right">
            <div className="text-2xl font-black text-slate-900 tracking-tight">{flight.arrivalTime}</div>
            <div className="font-bold text-sm text-slate-800">{destAirport?.city || "Arrival"}</div>
            <div className="text-xs text-slate-500 truncate">{destAirport?.iataCode} - {destAirport?.name}</div>
          </div>

        </div>

        {/* Fare Family Cards */}
        <div className="pt-2">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
            Select Fare Category &amp; Cabin
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {flight.fares.map((fare) => {
              const isSelected = selectedFare?.id === fare.id;

              return (
                <div
                  key={fare.id}
                  onClick={() => setSelectedFare(fare)}
                  className={`relative p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                    isSelected
                      ? "border-sky-600 bg-sky-50/50 ring-2 ring-sky-600/20 shadow-sm"
                      : "border-slate-200 hover:border-sky-300 bg-slate-50/40"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-extrabold text-sm text-slate-900">{fare.fareFamily}</span>
                    <span className="font-black text-base text-sky-700">{formatCurrency(fare.baseFare)}</span>
                  </div>

                  <div className="space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Luggage className="w-3.5 h-3.5 text-slate-400" />
                      <span>{fare.baggageAllowanceKg}kg Checked Baggage</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{fare.refundable ? "Refundable Ticket" : "Non-refundable"}</span>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-sky-600 text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="bg-slate-100 px-2 py-0.5 rounded">Standard 7kg Hand Baggage included</span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block">Total for {flightCriteria.passengerCount} traveler(s)</span>
              <span className="font-extrabold text-lg text-slate-900">
                {formatCurrency((selectedFare?.baseFare || 0) * flightCriteria.passengerCount)}
              </span>
            </div>
            <Button
              onClick={handleBook}
              className="h-11 px-6 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md shadow-sky-600/20 active:scale-95 transition-transform"
            >
              Select Seats <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
