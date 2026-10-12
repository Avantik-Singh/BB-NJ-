"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { TransportTabs } from "./transport-tabs";
import { TrainSearchForm } from "./train-search-form";
import { FlightSearchForm } from "./flight-search-form";
import { BusSearchForm } from "./bus-search-form";
import { useSearchStore } from "@/store/search-store";

export function UnifiedSearchPanel() {
  const { activeMode } = useSearchStore();

  return (
    <Card className="w-full max-w-6xl mx-auto shadow-2xl shadow-indigo-950/10 border-slate-200/90 rounded-3xl overflow-hidden bg-white">
      <TransportTabs />
      <CardContent className="p-4 sm:p-6 lg:p-8">
        {activeMode === "train" && <TrainSearchForm />}
        {activeMode === "flight" && <FlightSearchForm />}
        {activeMode === "bus" && <BusSearchForm />}
      </CardContent>
    </Card>
  );
}
