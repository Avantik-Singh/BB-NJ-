"use client";

import React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { UnifiedSearchPanel } from "@/components/search/unified-search-panel";
import { ResultsSection } from "@/components/results/results-section";
import { PopularRoutes } from "@/components/explore/popular-routes";
import { DestinationCards } from "@/components/explore/destination-cards";
import { TransportDiscovery } from "@/components/explore/transport-discovery";
import { BookingDrawer } from "@/components/booking/booking-drawer";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Shield, ArrowDown } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB] text-[#171A2E] font-sans selection:bg-indigo-500 selection:text-white">
      {/* 1. TOP NAVIGATION */}
      <Navbar />

      {/* 2. HERO & UNIFIED SEARCH PANEL */}
      <section className="relative pt-12 sm:pt-16 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle decorative background gradient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-100/60 via-amber-50/30 to-transparent -z-10 rounded-b-[4rem]" />

        {/* Hero Title & Tagline */}
        <div className="max-w-4xl mx-auto text-center space-y-3 mb-10">
          <Badge
            variant="outline"
            className="px-3.5 py-1 rounded-full bg-white/90 border-indigo-200 text-indigo-700 font-bold text-xs shadow-sm inline-flex items-center gap-1.5 backdrop-blur"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>
              Har Safar, Ek Jagah • India&apos;s Unified Travel Platform
            </span>
          </Badge>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-tight">
            Where will your journey take you?
          </h1>

          <p className="text-base sm:text-lg text-slate-600 font-medium max-w-2xl mx-auto">
            Trains, flights, and buses across India — all in one place. Discover
            routes, inspect seat layouts, and simulate bookings seamlessly.
          </p>
        </div>

        {/* Unified Search Box with 3 Transport Tabs */}
        <div className="relative z-20">
          <UnifiedSearchPanel />
        </div>
      </section>

      {/* 3. SAME-PAGE SEARCH RESULTS (TRAIN / FLIGHT / BUS) */}
      <div className="flex-1">
        <ResultsSection />
      </div>

      {/* 4. EXPLORE & DISCOVERY SECTIONS */}
      <PopularRoutes />
      <DestinationCards />
      <TransportDiscovery />

      {/* 5. MULTI-STEP BOOKING DRAWER / MODAL */}
      <BookingDrawer />

      {/* 6. COMPREHENSIVE FOOTER */}
      <Footer />
    </div>
  );
}
