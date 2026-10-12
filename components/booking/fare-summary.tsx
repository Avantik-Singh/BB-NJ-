"use client";

import React, { useState } from "react";
import { Tag, Check, ShieldCheck, Plus, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useBookingStore } from "@/store/booking-store";
import { calculateFare } from "@/lib/utils/calculate-fare";
import { formatCurrency } from "@/lib/utils/format-currency";
import faresData from "@/lib/mock-data/fares.json";
import { toast } from "sonner";

export function FareSummary() {
  const {
    transportMode,
    baseFarePerPassenger,
    passengerCount,
    selectedSeatIds,
    seatLayout,
    selectedExtras,
    toggleExtra,
    couponCode,
    discountAmount,
    applyCoupon,
    removeCoupon
  } = useBookingStore();

  const [inputCoupon, setInputCoupon] = useState("");
  const [couponError, setCouponError] = useState("");

  // Calculate seat premiums
  let seatPremiumsTotal = 0;
  if (seatLayout) {
    selectedSeatIds.forEach((id) => {
      const s = seatLayout.seats.find((seat) => seat.id === id);
      if (s) seatPremiumsTotal += s.price || 0;
    });
  }

  const fare = calculateFare({
    transportMode,
    baseFarePerPassenger,
    passengerCount,
    seatPremiumsTotal,
    selectedExtras,
    discountAmount
  });

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    if (!inputCoupon.trim()) return;

    const success = applyCoupon(inputCoupon);
    if (!success) {
      setCouponError("Invalid promo code or minimum spend requirement not met.");
      toast.error("Invalid coupon code or min spend not met");
    } else {
      toast.success(`Promo code [${inputCoupon.toUpperCase()}] applied successfully!`);
      setInputCoupon("");
    }
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h4 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">
          Fare Summary
        </h4>
        <span className="text-xs font-semibold text-slate-500">
          {passengerCount} Traveler{passengerCount > 1 ? "s" : ""}
        </span>
      </div>

      {/* Itemized lines */}
      <div className="space-y-2.5 text-xs">
        <div className="flex items-center justify-between text-slate-600">
          <span>Base Fare ({passengerCount} × {formatCurrency(baseFarePerPassenger)})</span>
          <span className="font-bold text-slate-900">{formatCurrency(fare.baseFare)}</span>
        </div>

        {seatPremiumsTotal > 0 && (
          <div className="flex items-center justify-between text-slate-600">
            <span>Seat Premiums &amp; Selection</span>
            <span className="font-bold text-slate-900">{formatCurrency(seatPremiumsTotal)}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-slate-600">
          <span>Taxes (GST 5%)</span>
          <span className="font-bold text-slate-900">{formatCurrency(fare.taxes)}</span>
        </div>

        <div className="flex items-center justify-between text-slate-600">
          <span>Convenience / Service Fee</span>
          <span className="font-bold text-slate-900">{formatCurrency(fare.serviceFee)}</span>
        </div>

        {selectedExtras.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <span className="font-bold text-[11px] text-slate-500 uppercase tracking-wider">
              Selected Add-ons:
            </span>
            {selectedExtras.map((extra) => (
              <div key={extra.id} className="flex items-center justify-between text-slate-600 pl-2">
                <span>• {extra.name}</span>
                <span className="font-bold text-slate-900">{formatCurrency(extra.price)}</span>
              </div>
            ))}
          </div>
        )}

        {fare.discount > 0 && (
          <div className="flex items-center justify-between text-emerald-600 font-bold bg-emerald-50/80 p-2 rounded-lg">
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Coupon [{couponCode}]
            </span>
            <span>-{formatCurrency(fare.discount)}</span>
          </div>
        )}
      </div>

      <Separator />

      {/* Total Amount */}
      <div className="flex items-baseline justify-between">
        <div>
          <span className="font-black text-base text-slate-900 block">Total Payable</span>
          <span className="text-[10px] text-slate-400 font-medium">All taxes &amp; fees included</span>
        </div>
        <div className="text-right">
          <span className="text-2xl font-black text-indigo-700 tracking-tight">
            {formatCurrency(fare.totalAmount)}
          </span>
        </div>
      </div>

      {/* Promo Code Box */}
      <div className="pt-2">
        {couponCode ? (
          <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs">
            <div className="flex items-center gap-2 text-emerald-800 font-bold">
              <Tag className="w-3.5 h-3.5" />
              <span>Coupon applied: {couponCode}</span>
            </div>
            <button
              onClick={removeCoupon}
              className="text-xs font-bold text-rose-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyCoupon} className="space-y-2">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                <Input
                  value={inputCoupon}
                  onChange={(e) => setInputCoupon(e.target.value)}
                  placeholder="Enter Promo Code"
                  className="pl-8 h-9 rounded-xl text-xs font-bold uppercase"
                />
              </div>
              <Button type="submit" variant="outline" size="sm" className="h-9 px-3 rounded-xl text-xs font-bold">
                Apply
              </Button>
            </div>
            {couponError && <p className="text-[11px] text-rose-600 font-medium">{couponError}</p>}
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span>Try:</span>
              <button
                type="button"
                onClick={() => {
                  const ok = applyCoupon("WELCOMEBAABA");
                  if (ok) toast.success("Applied WELCOMEBAABA (₹150 OFF)!");
                }}
                className="font-bold text-indigo-600 hover:underline"
              >
                WELCOMEBAABA
              </button>
              <span>or</span>
              <button
                type="button"
                onClick={() => {
                  const ok = applyCoupon("SAFAR200");
                  if (ok) toast.success("Applied SAFAR200 (₹200 OFF)!");
                }}
                className="font-bold text-indigo-600 hover:underline"
              >
                SAFAR200
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Recommended Extras Toggles */}
      <div className="pt-2 border-t border-slate-100 space-y-2">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
          Add-on Protections:
        </span>
        {faresData.extras.slice(0, 2).map((extra) => {
          const isAdded = selectedExtras.some((e) => e.id === extra.id);
          return (
            <div
              key={extra.id}
              onClick={() => toggleExtra(extra as any)}
              className={`p-2.5 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                isAdded
                  ? "border-indigo-600 bg-indigo-50/50 text-indigo-900"
                  : "border-slate-200 hover:border-slate-300 text-slate-700 bg-slate-50/30"
              }`}
            >
              <div className="flex items-center gap-2">
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                    isAdded ? "bg-indigo-600 border-indigo-600 text-white" : "border-slate-300 bg-white"
                  }`}
                >
                  {isAdded && "✓"}
                </div>
                <div>
                  <div className="font-semibold">{extra.name}</div>
                  <div className="text-[10px] text-slate-400">{extra.description}</div>
                </div>
              </div>
              <div className="font-bold text-xs whitespace-nowrap ml-2">
                +{formatCurrency(extra.price)}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
