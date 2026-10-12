"use client";

import React from "react";
import { Train, Plane, Bus, ShieldCheck, HelpCircle, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { useSearchStore } from "@/store/search-store";
import { toast } from "sonner";

export function TransportDiscovery() {
  const { setActiveMode } = useSearchStore();

  const handleExplore = (mode: "train" | "flight" | "bus", label: string) => {
    setActiveMode(mode);
    toast.info(`Switched to ${label}`);
    const searchSection = document.getElementById("search-results-section");
    if (searchSection) {
      searchSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* 3 Transport Pillars */}
      <div>
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge variant="outline" className="text-xs font-bold text-indigo-700 border-indigo-200 bg-indigo-50 mb-2">
            Multi-Modal Travel Tech
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            How Booking Baaba Powers Your Journey
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            We bring India&apos;s complex multi-transit network into one unified booking engine with interactive seat maps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Pillar 1: Trains */}
          <Card className="rounded-2xl border-slate-200/90 shadow-sm p-6 space-y-4 bg-white flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Train className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">Next-Gen Indian Railways</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Experience cutting-edge Vande Bharat chair cars, Tejas Rajdhani sleepers, and classic Shatabdi expresses. Review coach layouts with realistic lower, middle, upper, and side berth mapping.
                </p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Simulated RAC &amp; Waitlist tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Executive (EC) &amp; Chair Car (CC) layouts</span>
                </li>
              </ul>
            </div>
            <div className="pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleExplore("train", "Indian Railways")}
                className="w-full text-xs font-bold text-indigo-600 border-indigo-200 hover:bg-indigo-50 rounded-xl justify-between"
              >
                <span>Search Trains</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </Card>

          {/* Pillar 2: Flights */}
          <Card className="rounded-2xl border-slate-200/90 shadow-sm p-6 space-y-4 bg-white flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <Plane className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">Seamless Aerial Corridors</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Connect major Indian metropolitan hubs and select international gateways. Compare flexible fare families with transparent baggage allowances and choose window, aisle, or extra legroom seats.
                </p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Transparent Saver vs. Flexi fares</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Interactive A320 &amp; B787 cabin seat maps</span>
                </li>
              </ul>
            </div>
            <div className="pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleExplore("flight", "Domestic & Intl Flights")}
                className="w-full text-xs font-bold text-sky-600 border-sky-200 hover:bg-sky-50 rounded-xl justify-between"
              >
                <span>Search Flights</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </Card>

          {/* Pillar 3: Buses */}
          <Card className="rounded-2xl border-slate-200/90 shadow-sm p-6 space-y-4 bg-white flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Bus className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">Expressway Bus Fleets</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Travel comfortably across Indian highways aboard Volvo multi-axle coaches, BharatBenz semi-sleepers, and double deck AC sleepers. Pick exact boarding and dropping locations near you.
                </p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Upper &amp; lower deck sleeper berth selection</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Detailed pickup point address and timings</span>
                </li>
              </ul>
            </div>
            <div className="pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleExplore("bus", "Intercity Buses")}
                className="w-full text-xs font-bold text-amber-700 border-amber-300 hover:bg-amber-50 rounded-xl justify-between"
              >
                <span>Search Buses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </Card>

        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h3>
        </div>

        <Accordion className="w-full bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-xs sm:text-sm font-bold text-left hover:no-underline">
              Is Booking Baaba an official ticketing agent?
            </AccordionTrigger>
            <AccordionContent className="text-xs text-slate-500 leading-relaxed">
              Booking Baaba is a demonstration frontend application built for seamless UX prototyping. All schedules, availability, PNRs, and confirmations are mock simulations and are strictly not valid for actual transit on Indian Railways, airlines, or bus fleets.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="text-xs sm:text-sm font-bold text-left hover:no-underline">
              How does the interactive seat selection work?
            </AccordionTrigger>
            <AccordionContent className="text-xs text-slate-500 leading-relaxed">
              When you select a service with a supported layout, our system loads the physical seat grid. Available seats can be clicked to assign them to your travelers. Occupied seats are locked and unselectable. Any seat premiums are itemized in your live fare summary.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className="text-xs sm:text-sm font-bold text-left hover:no-underline">
              Can I view or cancel my bookings later?
            </AccordionTrigger>
            <AccordionContent className="text-xs text-slate-500 leading-relaxed">
              Yes! Click on &quot;My Trips&quot; in the top navigation bar at any time to inspect your saved reservations, print your demo e-tickets, or simulate a cancellation.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger className="text-xs sm:text-sm font-bold text-left hover:no-underline">
              What promo codes can I try during checkout?
            </AccordionTrigger>
            <AccordionContent className="text-xs text-slate-500 leading-relaxed">
              You can test our centralized fare calculator using coupon codes: <strong className="text-indigo-600">WELCOMEBAABA</strong> (₹150 off on ₹500+ spend) or <strong className="text-indigo-600">SAFAR200</strong> (₹200 off on ₹1,000+ spend).
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

    </section>
  );
}
