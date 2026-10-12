"use client";

import React from "react";
import { Bus as BusIcon, Clock, ArrowRight, Snowflake, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bus } from "@/types/transport";
import { getCityById, getOperatorById } from "@/lib/services/route-service";
import { formatCurrency, formatDuration } from "@/lib/utils/format-currency";
import { useBookingStore } from "@/store/booking-store";
import { useSearchStore } from "@/store/search-store";

interface BusResultCardProps {
  bus: Bus;
}

export function BusResultCard({ bus }: BusResultCardProps) {
  const { busCriteria } = useSearchStore();
  const { startBooking } = useBookingStore();

  const originCity = getCityById(bus.originCityId);
  const destCity = getCityById(bus.destinationCityId);
  const operator = getOperatorById(bus.operatorId);

  const handleBook = () => {
    startBooking({
      transportMode: "bus",
      service: bus,
      selectedClassOrFamily: bus.busType.replace("_", " "),
      baseFare: bus.farePerSeat,
      seatLayoutId: bus.seatLayoutId,
      passengerCount: busCriteria.passengerCount
    });
  };

  return (
    <Card className="border border-slate-200/90 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden">
      <CardContent className="p-5 sm:p-6 space-y-5">
        
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <BusIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-tight">
                  {operator?.name || bus.serviceName}
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">{bus.serviceName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {bus.isAC && (
              <Badge variant="outline" className="text-xs font-bold text-sky-700 border-sky-200 bg-sky-50 flex items-center gap-1">
                <Snowflake className="w-3 h-3 text-sky-500" /> AC Coach
              </Badge>
            )}
            <Badge variant="outline" className="text-xs font-bold text-amber-700 border-amber-200 bg-amber-50">
              {bus.busType.replace("_", " ")}
            </Badge>
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          
          {/* Departure */}
          <div className="sm:col-span-4">
            <div className="text-2xl font-black text-slate-900 tracking-tight">{bus.departureTime}</div>
            <div className="font-bold text-sm text-slate-800">{originCity?.name || "Departure"}</div>
            <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-slate-400" />
              <span>{bus.boardingPoints.length} Boarding Points</span>
            </div>
          </div>

          {/* Duration Line */}
          <div className="sm:col-span-4 flex flex-col items-center justify-center px-2">
            <span className="text-xs font-semibold text-slate-500 mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" /> {formatDuration(bus.durationMinutes)}
            </span>
            <div className="w-full flex items-center gap-1">
              <div className="w-2 h-2 rounded-full border-2 border-amber-500 bg-white" />
              <div className="flex-1 h-0.5 bg-gradient-to-r from-amber-400 via-slate-300 to-amber-400 relative">
                <div className="absolute left-1/2 -top-1.5 -translate-x-1/2 bg-white px-1">
                  <BusIcon className="w-3 h-3 text-amber-600" />
                </div>
              </div>
              <div className="w-2 h-2 rounded-full border-2 border-amber-500 bg-amber-500" />
            </div>
            <span className="text-[10px] text-amber-700 font-bold mt-1">Expressway Transit</span>
          </div>

          {/* Arrival */}
          <div className="sm:col-span-4 sm:text-right">
            <div className="text-2xl font-black text-slate-900 tracking-tight">{bus.arrivalTime}</div>
            <div className="font-bold text-sm text-slate-800">{destCity?.name || "Arrival"}</div>
            <div className="text-xs text-slate-500 flex items-center sm:justify-end gap-1 mt-0.5">
              <span>{bus.droppingPoints.length} Dropping Points</span>
              <MapPin className="w-3 h-3 text-slate-400" />
            </div>
          </div>

        </div>

        {/* Boarding and Amenities List */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {bus.amenities.map((amenity, idx) => (
            <span key={idx} className="text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
              {amenity}
            </span>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="text-xs text-slate-500">
            <span className="text-emerald-600 font-bold">Free Cancellation</span> up to 6 hours before departure
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block">Per seat fare</span>
              <span className="font-extrabold text-xl text-slate-900">
                {formatCurrency(bus.farePerSeat)}
              </span>
            </div>
            <Button
              onClick={handleBook}
              className="h-11 px-6 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md shadow-amber-500/20 active:scale-95 transition-transform"
            >
              Select Seats <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
