"use client";

import React, { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogIn, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { AuthUser } from "./types";

interface SignInDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLoginSuccess?: (user: AuthUser) => void;
  onOpenRegister?: () => void;
}

export function SignInDialog({
  open,
  onOpenChange,
  onLoginSuccess,
  onOpenRegister,
}: SignInDialogProps) {
  const [showPassword, setShowPassword] = useState(false);

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      toast.error("Please enter your Email or Mobile number");
      return;
    }
    if (!password) {
      toast.error("Please enter your password");
      return;
    }

    const userName = identifier.includes("@")
      ? identifier.split("@")[0]
      : "Traveler";
    const displayName = userName.charAt(0).toUpperCase() + userName.slice(1);

    const loggedUser: AuthUser = {
      name: displayName,
      email: identifier.includes("@")
        ? identifier
        : `${identifier}@bookingbaaba.in`,
      phone: !identifier.includes("@") ? identifier : "9876543210",
    };

    if (typeof window !== "undefined") {
      localStorage.setItem("bb_user", JSON.stringify(loggedUser));
    }

    if (onLoginSuccess) {
      onLoginSuccess(loggedUser);
    }

    toast.success(`Welcome back, ${displayName}! You are signed in.`);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md w-full p-0 overflow-hidden rounded-3xl border-slate-200 dark:border-slate-800 shadow-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-indigo-700 via-indigo-600 to-indigo-800 p-6 text-white text-left relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center gap-2 mb-2">
            <span className="w-7 h-7 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center font-black text-sm">
              B
            </span>
            <span className="text-xs uppercase font-extrabold tracking-wider text-indigo-200">
              Booking Baba Member
            </span>
          </div>
          <DialogTitle className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
            <LogIn className="w-6 h-6 text-amber-300" />
            <span>Sign In</span>
          </DialogTitle>
          <p className="text-xs text-indigo-100 font-medium mt-1">
            Access your booked tickets, seat reservations, and traveler profiles
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6">
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Email or Mobile Number
              </Label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  type="text"
                  placeholder="name@email.com or 9876543210"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="pl-9 h-11 text-xs rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus-visible:ring-indigo-500"
                  required
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Password
                </Label>
                <button
                  type="button"
                  onClick={() =>
                    toast.info("Password reset OTP sent to registered mobile.")
                  }
                  className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9 pr-9 h-11 text-xs rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus-visible:ring-indigo-500"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-600/20 cursor-pointer"
            >
              Sign In to Booking Baba
            </Button>

            {/* Link to Separate Register Dialog */}
            <div className="text-center pt-2 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    onOpenChange(false);
                    onOpenRegister?.();
                  }}
                  className="font-bold text-indigo-600 dark:text-blue-900 hover:underline cursor-pointer"
                >
                  Create an account (Register)
                </button>
              </p>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
