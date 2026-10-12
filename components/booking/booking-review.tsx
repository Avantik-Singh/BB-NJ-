"use client";

import React from "react";
import { ShieldCheck, User, Calendar, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useBookingStore } from "@/store/booking-store";
import { getStationById, getAirportById, getCityById } from "@/lib/services/route-service";
import { Train, Flight, Bus } from "@/types/transport";
import { formatCurrency } from "@/lib/utils/format-currency";

export function BookingReview() {
  const {
    transportMode,
    selectedService,
    selectedClassOrFamily,
    passengers,
    contactEmail,
    contactPhone,
    selectedSeatIds,
    seatLayout,
    completeBooking
  } = useBookingStore();

  if (!selectedService) return null;

  let serviceTitle = "";
  let serviceSubtitle = "";
  let originTitle = "";
  let destTitle = "";
  let depTime = "";
  let arrTime = "";

  if (transportMode === "train") {
    const t = selectedService as Train;
    serviceTitle = `${t.trainName} (#${t.trainNumber})`;
    serviceSubtitle = `Category: ${t.category} • Class: ${selectedClassOrFamily}`;
    const st1 = getStationById(t.originStationId);
    const st2 = getStationById(t.destinationStationId);
    originTitle = st1 ? `${st1.city} [${st1.code}]` : t.originStationId;
    destTitle = st2 ? `${st2.city} [${st2.code}]` : t.destinationStationId;
    depTime = t.departureTime;
    arrTime = t.arrivalTime;
  } else if (transportMode === "flight") {
    const f = selectedService as Flight;
    serviceTitle = `${f.airlineName} - ${f.flightNumber}`;
    serviceSubtitle = `Cabin: ${selectedClassOrFamily} • Non-Stop`;
    const ap1 = getAirportById(f.originAirportId);
    const ap2 = getAirportById(f.destinationAirportId);
    originTitle = ap1 ? `${ap1.city} (${ap1.iataCode})` : f.originAirportId;
    destTitle = ap2 ? `${ap2.city} (${ap2.iataCode})` : f.destinationAirportId;
    depTime = f.departureTime;
    arrTime = f.arrivalTime;
  } else {
    const b = selectedService as Bus;
    serviceTitle = b.serviceName;
    serviceSubtitle = `Type: ${b.busType.replace("_", " ")} ${b.isAC ? "• AC" : ""}`;
    const c1 = getCityById(b.originCityId);
    const c2 = getCityById(b.destinationCityId);
    originTitle = c1 ? c1.name : b.originCityId;
    destTitle = c2 ? c2.name : b.destinationCityId;
    depTime = b.departureTime;
    arrTime = b.arrivalTime;
  }

  return (
    <div className="space-y-6">
      
      {/* Notice Banner */}
      <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
        <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0" />
        <span>
          <strong>Simulated Booking:</strong> No real payment or charges will be processed. Confirming this step simulates an official reservation and saves the ticket in My Trips.
        </span>
      </div>

      {/* Journey Card */}
      <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h4 className="font-extrabold text-base text-slate-900">{serviceTitle}</h4>
            <p className="text-xs text-slate-500">{serviceSubtitle}</p>
          </div>
          <Badge className="bg-indigo-50 text-indigo-700 border-indigo-200 uppercase font-bold text-xs">
            {transportMode}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Departure</span>
            <div className="text-xl font-black text-slate-900">{depTime}</div>
            <div className="text-xs font-semibold text-slate-700">{originTitle}</div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Arrival</span>
            <div className="text-xl font-black text-slate-900">{arrTime}</div>
            <div className="text-xs font-semibold text-slate-700">{destTitle}</div>
          </div>
        </div>
      </div>

      {/* Passengers & Seats Summary */}
      <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-3">
        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">
          Travelers &amp; Seat Allocation
        </h4>
        <div className="divide-y divide-slate-100 text-xs">
          {passengers.map((p, idx) => {
            const assignedSeatId = selectedSeatIds[idx];
            const seatObj = seatLayout?.seats.find((s) => s.id === assignedSeatId);

            return (
              <div key={idx} className="py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-bold text-slate-900">
                    {p.firstName || "Traveler"} {p.lastName || ""}
                  </span>
                  <span className="text-slate-500">
                    ({p.gender}, {p.age} yrs)
                  </span>
                </div>
                <div>
                  {seatObj ? (
                    <span className="font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                      Seat: {seatObj.label} ({seatObj.type})
                    </span>
                  ) : (
                    <span className="text-slate-400 italic">Auto-Assigned Berth</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Communication Contacts */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs space-y-1">
        <div className="font-bold text-slate-700">Digital Tickets Sent To:</div>
        <div className="text-slate-600">Email: <strong>{contactEmail}</strong></div>
        <div className="text-slate-600">WhatsApp / SMS: <strong>+91 {contactPhone}</strong></div>
      </div>

      {/* Action Button */}
      <div className="pt-2">
        <Button
          onClick={() => completeBooking()}
          className="w-full h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow-xl shadow-emerald-600/25 active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>Confirm &amp; Generate Demo Ticket</span>
        </Button>
      </div>

    </div>
  );
}
