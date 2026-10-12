"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Train, Plane, Bus, Compass, Ticket, HelpCircle, Shield, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useSearchStore } from "@/store/search-store";
import { MyTripsDialog } from "@/components/booking/my-trips";
import { toast } from "sonner";

export function Navbar() {
  const { activeMode, setActiveMode } = useSearchStore();
  const [tripsOpen, setTripsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-amber-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <span className="font-black text-xl tracking-tighter">B</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-slate-900">Booking Baaba</span>
                <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                  India
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium tracking-tight -mt-0.5">Har Safar, Ek Jagah</p>
            </div>
          </Link>

          {/* Desktop Navigation Modes */}
          <nav className="hidden md:flex items-center gap-1 p-1 bg-slate-100/80 rounded-xl border border-slate-200/60">
            <button
              onClick={() => setActiveMode("train")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeMode === "train"
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Train className="w-3.5 h-3.5" /> Trains
            </button>
            <button
              onClick={() => setActiveMode("flight")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeMode === "flight"
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Plane className="w-3.5 h-3.5" /> Flights
            </button>
            <button
              onClick={() => setActiveMode("bus")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeMode === "bus"
                  ? "bg-white text-indigo-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Bus className="w-3.5 h-3.5" /> Buses
            </button>
          </nav>
        </div>

        {/* Secondary Links & Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTripsOpen(true)}
            className="flex items-center gap-2 text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 font-medium text-xs sm:text-sm rounded-lg"
          >
            <Ticket className="w-4 h-4 text-amber-500" />
            <span>My Trips</span>
          </Button>

          <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-slate-200">
            <button
              type="button"
              onClick={() => toast.success("Live Demo Active: IRCTC trains, domestic flights & intercity buses are simulated.")}
              className="text-xs font-semibold text-slate-500 hover:text-emerald-700 flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-emerald-50 transition-colors"
              title="Click to check status"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Demo
            </button>
            <Badge
              variant="outline"
              onClick={() => toast.info("Currency: Indian Rupee (₹ INR). All displayed fares include GST and domestic taxes.")}
              className="text-xs font-bold border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 cursor-pointer transition-colors"
              title="Indian Rupee (₹ INR)"
            >
              ₹ INR
            </Badge>
          </div>

          {/* Mobile menu sheet */}
          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50">
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader className="pb-4 border-b">
                  <SheetTitle className="text-left font-bold text-indigo-600">Booking Baaba</SheetTitle>
                </SheetHeader>
                <div className="py-4 space-y-2">
                  <button
                    onClick={() => {
                      setActiveMode("train");
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold ${
                      activeMode === "train" ? "bg-indigo-50 text-indigo-600" : "text-slate-700"
                    }`}
                  >
                    <Train className="w-4 h-4" /> Indian Trains
                  </button>
                  <button
                    onClick={() => {
                      setActiveMode("flight");
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold ${
                      activeMode === "flight" ? "bg-indigo-50 text-indigo-600" : "text-slate-700"
                    }`}
                  >
                    <Plane className="w-4 h-4" /> Flights
                  </button>
                  <button
                    onClick={() => {
                      setActiveMode("bus");
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold ${
                      activeMode === "bus" ? "bg-indigo-50 text-indigo-600" : "text-slate-700"
                    }`}
                  >
                    <Bus className="w-4 h-4" /> Intercity Buses
                  </button>
                  <div className="pt-4 border-t">
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2"
                      onClick={() => {
                        setTripsOpen(true);
                        setMobileMenuOpen(false);
                      }}
                    >
                      <Ticket className="w-4 h-4 text-amber-500" /> My Trips &amp; Bookings
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <MyTripsDialog open={tripsOpen} onOpenChange={setTripsOpen} />
    </header>
  );
}
