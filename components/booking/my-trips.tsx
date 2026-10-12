"use client";

import React, { useEffect, useState } from "react";
import { Ticket, Calendar, MapPin, XCircle, Printer, AlertCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Booking } from "@/types/booking";
import { getStoredBookings, cancelStoredBooking } from "@/lib/services/booking-service";
import { formatCurrency } from "@/lib/utils/format-currency";

interface MyTripsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MyTripsDialog({ open, onOpenChange }: MyTripsDialogProps) {
  const [trips, setTrips] = useState<Booking[]>([]);

  useEffect(() => {
    if (open) {
      setTrips(getStoredBookings());
    }
  }, [open]);

  const handleCancel = (bookingId: string) => {
    cancelStoredBooking(bookingId);
    setTrips(getStoredBookings());
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl border-slate-200">
        <DialogHeader className="pb-3 border-b">
          <div className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-indigo-600" />
            <DialogTitle className="text-lg font-black text-slate-900">
              My Trips &amp; Simulated Reservations
            </DialogTitle>
          </div>
          <p className="text-xs text-slate-500">
            View, cancel, or reprint your simulated travel bookings
          </p>
        </DialogHeader>

        <div className="py-2 space-y-3">
          {trips.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Ticket className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-900">No Bookings Yet</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-0.5">
                  Search for trains, flights, or buses on the homepage and complete a simulated booking to see your tickets here!
                </p>
              </div>
            </div>
          ) : (
            trips.map((booking) => {
              const isCancelled = booking.status === "cancelled";

              return (
                <div
                  key={booking.id}
                  className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-sm text-indigo-700 tracking-wider">
                          {booking.bookingReference}
                        </span>
                        <Badge
                          variant={isCancelled ? "destructive" : "default"}
                          className={`text-[10px] font-black uppercase ${
                            isCancelled
                              ? "bg-rose-100 text-rose-700 border-rose-200"
                              : "bg-emerald-100 text-emerald-800 border-emerald-200"
                          }`}
                        >
                          {booking.status}
                        </Badge>
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 mt-1">
                        {booking.serviceName}
                      </h4>
                    </div>

                    <Badge className="bg-slate-100 text-slate-700 uppercase font-bold text-[10px]">
                      {booking.transportMode}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-slate-100">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">From</span>
                      <span className="font-bold text-slate-800">{booking.originName}</span>
                      <span className="text-slate-500 ml-1.5 font-semibold">({booking.departureTime})</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">To</span>
                      <span className="font-bold text-slate-800">{booking.destinationName}</span>
                      <span className="text-slate-500 ml-1.5 font-semibold">({booking.arrivalTime})</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                    <div>
                      <span className="text-slate-500">{booking.passengerCount} Traveler(s) • </span>
                      <span className="font-bold text-slate-900">
                        {formatCurrency(booking.fare.totalAmount)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.print()}
                        className="h-8 text-xs font-semibold gap-1 text-slate-600"
                      >
                        <Printer className="w-3.5 h-3.5" /> Print
                      </Button>

                      {!isCancelled && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCancel(booking.id)}
                          className="h-8 text-xs font-semibold gap-1 text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Cancel Demo
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
