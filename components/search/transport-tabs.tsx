"use client";

import React from "react";
import { Train, Plane, Bus } from "lucide-react";
import { useSearchStore } from "@/store/search-store";
import { TransportMode } from "@/types/route";
import { toast } from "sonner";

export function TransportTabs() {
  const { activeMode, setActiveMode } = useSearchStore();

  const tabs: {
    id: TransportMode;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge: string;
    activeText: string;
    activeBorder: string;
    activeBg: string;
  }[] = [
    {
      id: "train",
      label: "Trains",
      icon: Train,
      badge: "Vande Bharat & Express",
      activeText: "text-indigo-700",
      activeBorder: "border-indigo-600",
      activeBg: "bg-indigo-600"
    },
    {
      id: "flight",
      label: "Flights",
      icon: Plane,
      badge: "Domestic & Int'l",
      activeText: "text-sky-700",
      activeBorder: "border-sky-600",
      activeBg: "bg-sky-600"
    },
    {
      id: "bus",
      label: "Buses",
      icon: Bus,
      badge: "Volvo & Sleepers",
      activeText: "text-amber-700",
      activeBorder: "border-amber-500",
      activeBg: "bg-amber-500"
    }
  ];

  return (
    <div className="flex items-center gap-2 border-b border-slate-200/80 px-4 sm:px-6 pt-4 bg-slate-50/70 rounded-t-3xl overflow-x-auto scrollbar-none">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeMode === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveMode(tab.id);
              toast.info(`Switched to ${tab.label}`);
            }}
            className={`relative flex items-center gap-3 px-5 py-3.5 rounded-t-2xl font-bold text-sm transition-all whitespace-nowrap cursor-pointer select-none ${
              isActive
                ? `bg-white ${tab.activeText} shadow-sm border-t-2 ${tab.activeBorder}`
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
            }`}
          >
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                isActive ? `${tab.activeBg} text-white` : "bg-slate-200 text-slate-600"
              }`}
            >
              <Icon className="w-4 h-4" />
            </div>
            
            <div className="text-left">
              <div className="leading-tight">{tab.label}</div>
              <div className="text-[10px] font-normal text-slate-500 leading-none mt-0.5">{tab.badge}</div>
            </div>

            {isActive && (
              <div className="absolute -bottom-px left-0 right-0 h-1 bg-white" />
            )}
          </button>
        );
      })}
    </div>
  );
}
