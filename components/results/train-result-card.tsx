"use client";

import React, { useState } from "react";
import { Train as TrainIcon, Clock, ArrowRight, ShieldCheck, Sparkles, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Train, TrainClassAvailability } from "@/types/transport";
import { getStationById } from "@/lib/services/route-service";
import { formatCurrency, formatDuration } from "@/lib/utils/format-currency";
import { useBookingStore } from "@/store/booking-store";
import { useSearchStore } from "@/store/search-store";

interface TrainResultCardProps {
  train: Train;
}

export function TrainResultCard({ train }: TrainResultCardProps) {
  const { trainCriteria } = useSearchStore();
  const { startBooking } = useBookingStore();
  
  // Select first available class by default
  const [selectedClass, setSelectedClass] = useState<TrainClassAvailability>(
    train.classes[0] || null
  );

  const originStation = getStationById(train.originStationId);
  const destStation = getStationById(train.destinationStationId);

  const handleBook = () => {
    if (!selectedClass) return;

    startBooking({
      transportMode: "train",
      service: train,
      selectedClassOrFamily: selectedClass.classCode,
      baseFare: selectedClass.fare,
      seatLayoutId: selectedClass.seatLayoutId,
      passengerCount: trainCriteria.passengerCount
    });
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case "Vande Bharat":
        return "bg-amber-500/10 text-amber-700 border-amber-300 font-extrabold";
      case "Rajdhani":
        return "bg-indigo-500/10 text-indigo-700 border-indigo-300 font-bold";
      case "Shatabdi":
        return "bg-blue-500/10 text-blue-700 border-blue-300 font-bold";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <Card className="border border-slate-200/90 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden">
      <CardContent className="p-5 sm:p-6 space-y-5">
        
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <TrainIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-tight">
                  {train.trainName}
                </h3>
                <span className="font-bold text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                  #{train.trainNumber}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Runs on Daily Schedule • Pantry Onboard</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className={`text-xs px-2.5 py-1 ${getCategoryBadgeClass(train.category)}`}>
              {train.category === "Vande Bharat" && <Sparkles className="w-3 h-3 mr-1 text-amber-500" />}
              {train.category}
            </Badge>
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          
          {/* Departure */}
          <div className="sm:col-span-4">
            <div className="text-2xl font-black text-slate-900 tracking-tight">{train.departureTime}</div>
            <div className="font-bold text-sm text-slate-800">{originStation?.city || "Departure"}</div>
            <div className="text-xs text-slate-500 truncate">{originStation?.name} [{originStation?.code}]</div>
          </div>

          {/* Duration Line */}
          <div className="sm:col-span-4 flex flex-col items-center justify-center px-2">
            <span className="text-xs font-semibold text-slate-500 mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" /> {formatDuration(train.durationMinutes)}
            </span>
            <div className="w-full flex items-center gap-1">
              <div className="w-2 h-2 rounded-full border-2 border-indigo-600 bg-white" />
              <div className="flex-1 h-0.5 bg-gradient-to-r from-indigo-500 via-slate-300 to-indigo-500 relative">
                <div className="absolute left-1/2 -top-1.5 -translate-x-1/2 bg-white px-1">
                  <TrainIcon className="w-3 h-3 text-indigo-600" />
                </div>
              </div>
              <div className="w-2 h-2 rounded-full border-2 border-indigo-600 bg-indigo-600" />
            </div>
            <span className="text-[10px] text-emerald-600 font-bold mt-1">Superfast Route</span>
          </div>

          {/* Arrival */}
          <div className="sm:col-span-4 sm:text-right">
            <div className="text-2xl font-black text-slate-900 tracking-tight">{train.arrivalTime}</div>
            <div className="font-bold text-sm text-slate-800">{destStation?.city || "Arrival"}</div>
            <div className="text-xs text-slate-500 truncate">{destStation?.name} [{destStation?.code}]</div>
          </div>

        </div>

        {/* Classes & Fares Carousel / Grid */}
        <div className="pt-2">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
            Select Travel Class &amp; Berth
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {train.classes.map((cls) => {
              const isSelected = selectedClass?.classCode === cls.classCode;
              const isAvailable = cls.status === "AVAILABLE";

              return (
                <div
                  key={cls.classCode}
                  onClick={() => setSelectedClass(cls)}
                  className={`relative p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/20 shadow-sm"
                      : "border-slate-200 hover:border-indigo-300 bg-slate-50/40"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-extrabold text-sm text-slate-900">{cls.classCode}</span>
                    <span className="font-black text-sm text-indigo-700">{formatCurrency(cls.fare)}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate mb-1">{cls.className}</div>
                  
                  <div className="flex items-center gap-1 text-[10px] font-bold">
                    {isAvailable ? (
                      <span className="text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded">
                        AVL {cls.availableCount || 12}
                      </span>
                    ) : cls.status === "RAC" ? (
                      <span className="text-amber-700 bg-amber-100/80 px-1.5 py-0.5 rounded">
                        RAC {cls.availableCount || 4}
                      </span>
                    ) : (
                      <span className="text-rose-700 bg-rose-100/80 px-1.5 py-0.5 rounded">
                        WL {cls.availableCount || 2}
                      </span>
                    )}
                  </div>

                  {isSelected && (
                    <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Amenities and CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {train.amenities.slice(0, 3).map((amenity, idx) => (
              <span key={idx} className="text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                {amenity}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block">Total for {trainCriteria.passengerCount} traveler(s)</span>
              <span className="font-extrabold text-lg text-slate-900">
                {formatCurrency((selectedClass?.fare || 0) * trainCriteria.passengerCount)}
              </span>
            </div>
            <Button
              onClick={handleBook}
              className="h-11 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/20 active:scale-95 transition-transform"
            >
              Select Seats <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
