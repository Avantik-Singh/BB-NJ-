import { create } from "zustand";
import { Train, Flight, Bus } from "@/types/transport";
import { TransportMode } from "@/types/route";
import { BookingStep, Booking, BookingExtra } from "@/types/booking";
import { SeatLayout, Seat } from "@/types/seat";
import { Passenger } from "@/types/passenger";
import { getSeatLayoutById } from "@/lib/services/seat-service";
import { calculateFare } from "@/lib/utils/calculate-fare";
import { generateBookingReference, saveBookingLocally } from "@/lib/services/booking-service";
import { getStationById, getAirportById, getCityById, getOperatorById } from "@/lib/services/route-service";
import faresData from "@/lib/mock-data/fares.json";

interface BookingState {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;

  currentStep: BookingStep;
  setCurrentStep: (step: BookingStep) => void;

  // Selected Service
  transportMode: TransportMode;
  selectedService: Train | Flight | Bus | null;
  selectedClassOrFamily: string;
  baseFarePerPassenger: number;

  // Seats
  seatLayout: SeatLayout | null;
  selectedSeatIds: string[];
  toggleSeatSelection: (seat: Seat, maxSeats: number) => void;
  autoSelectSeats: () => void;

  // Boarding / Dropping (Bus)
  boardingPointId?: string;
  droppingPointId?: string;
  setBoardingPoint: (id: string) => void;
  setDroppingPoint: (id: string) => void;

  // Passengers
  passengerCount: number;
  passengers: Passenger[];
  setPassengers: (passengers: Passenger[]) => void;
  contactEmail: string;
  contactPhone: string;
  setContactInfo: (email: string, phone: string) => void;

  // Extras & Discount
  selectedExtras: BookingExtra[];
  toggleExtra: (extra: BookingExtra) => void;
  couponCode: string;
  discountAmount: number;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  // Confirmation
  confirmedBooking: Booking | null;

  // Actions
  startBooking: (params: {
    transportMode: TransportMode;
    service: Train | Flight | Bus;
    selectedClassOrFamily: string;
    baseFare: number;
    seatLayoutId?: string;
    passengerCount: number;
  }) => void;
  nextStep: () => void;
  prevStep: () => void;
  completeBooking: () => Booking;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  isOpen: false,
  setIsOpen: (open) => set({ isOpen: open }),

  currentStep: "seats",
  setCurrentStep: (step) => set({ currentStep: step }),

  transportMode: "train",
  selectedService: null,
  selectedClassOrFamily: "",
  baseFarePerPassenger: 0,

  seatLayout: null,
  selectedSeatIds: [],
  toggleSeatSelection: (seat, maxSeats) => {
    if (seat.status === "occupied" || seat.status === "blocked") return;

    const currentSelected = get().selectedSeatIds;
    if (currentSelected.includes(seat.id)) {
      set({ selectedSeatIds: currentSelected.filter((id) => id !== seat.id) });
    } else {
      if (currentSelected.length >= maxSeats) {
        // Replace or enforce limit: keep latest maxSeats - 1 and add new
        const updated = [...currentSelected.slice(1), seat.id];
        set({ selectedSeatIds: updated });
      } else {
        set({ selectedSeatIds: [...currentSelected, seat.id] });
      }
    }
  },

  autoSelectSeats: () => {
    const state = get();
    if (!state.seatLayout) return;
    const available = state.seatLayout.seats.filter(
      (s) => s.status !== "occupied" && s.status !== "blocked"
    );
    const chosen = available.slice(0, state.passengerCount).map((s) => s.id);
    set({ selectedSeatIds: chosen });
  },

  boardingPointId: undefined,
  droppingPointId: undefined,
  setBoardingPoint: (id) => set({ boardingPointId: id }),
  setDroppingPoint: (id) => set({ droppingPointId: id }),

  passengerCount: 1,
  passengers: [],
  setPassengers: (passengers) => set({ passengers }),
  contactEmail: "traveler@bookingbaaba.com",
  contactPhone: "9876543210",
  setContactInfo: (email, phone) => set({ contactEmail: email, contactPhone: phone }),

  selectedExtras: [],
  toggleExtra: (extra) => {
    const current = get().selectedExtras;
    const exists = current.some((e) => e.id === extra.id);
    if (exists) {
      set({ selectedExtras: current.filter((e) => e.id !== extra.id) });
    } else {
      set({ selectedExtras: [...current, extra] });
    }
  },

  couponCode: "",
  discountAmount: 0,
  applyCoupon: (code) => {
    const upperCode = code.trim().toUpperCase();
    const discounts = faresData.discounts as Record<string, { code: string; discountAmount: number; minimumSpend: number }>;
    const discountObj = discounts[upperCode];

    if (discountObj) {
      const state = get();
      const currentTotal = state.baseFarePerPassenger * state.passengerCount;
      if (currentTotal >= discountObj.minimumSpend) {
        set({ couponCode: upperCode, discountAmount: discountObj.discountAmount });
        return true;
      }
    }
    return false;
  },
  removeCoupon: () => set({ couponCode: "", discountAmount: 0 }),

  confirmedBooking: null,

  startBooking: ({
    transportMode,
    service,
    selectedClassOrFamily,
    baseFare,
    seatLayoutId,
    passengerCount
  }) => {
    const layout = seatLayoutId ? getSeatLayoutById(seatLayoutId) || null : null;

    const defaultNames = [
      { firstName: "Rahul", lastName: "Sharma", age: 30, gender: "M" as const },
      { firstName: "Priya", lastName: "Sharma", age: 28, gender: "F" as const },
      { firstName: "Amit", lastName: "Verma", age: 34, gender: "M" as const },
      { firstName: "Ananya", lastName: "Iyer", age: 26, gender: "F" as const },
      { firstName: "Rohan", lastName: "Gupta", age: 32, gender: "M" as const },
      { firstName: "Sneha", lastName: "Reddy", age: 27, gender: "F" as const }
    ];

    // Initialize default friendly demo passengers based on count
    const initialPassengers: Passenger[] = Array.from({ length: passengerCount }, (_, i) => ({
      id: `p-${i + 1}`,
      firstName: defaultNames[i % defaultNames.length].firstName,
      lastName: defaultNames[i % defaultNames.length].lastName,
      age: defaultNames[i % defaultNames.length].age,
      gender: defaultNames[i % defaultNames.length].gender
    }));

    // Auto select first boarding & dropping point for buses
    let initialBoarding: string | undefined = undefined;
    let initialDropping: string | undefined = undefined;
    if ("boardingPoints" in service && service.boardingPoints.length > 0) {
      initialBoarding = service.boardingPoints[0].id;
    }
    if ("droppingPoints" in service && service.droppingPoints.length > 0) {
      initialDropping = service.droppingPoints[0].id;
    }

    set({
      isOpen: true,
      currentStep: layout ? "seats" : "passengers",
      transportMode,
      selectedService: service,
      selectedClassOrFamily,
      baseFarePerPassenger: baseFare,
      seatLayout: layout,
      selectedSeatIds: [],
      passengerCount,
      passengers: initialPassengers,
      boardingPointId: initialBoarding,
      droppingPointId: initialDropping,
      selectedExtras: [],
      couponCode: "",
      discountAmount: 0,
      confirmedBooking: null
    });
  },

  nextStep: () => {
    const stepOrder: BookingStep[] = ["seats", "passengers", "review", "confirmation"];
    const current = get().currentStep;
    const currentIndex = stepOrder.indexOf(current);
    if (currentIndex >= 0 && currentIndex < stepOrder.length - 1) {
      if (current === "review") {
        get().completeBooking();
        return;
      }
      set({ currentStep: stepOrder[currentIndex + 1] });
    }
  },

  prevStep: () => {
    const stepOrder: BookingStep[] = ["seats", "passengers", "review", "confirmation"];
    const current = get().currentStep;
    const currentIndex = stepOrder.indexOf(current);
    if (currentIndex > 0) {
      // If we don't have a seat layout and we are at passengers, don't go back to seats
      if (current === "passengers" && !get().seatLayout) return;
      set({ currentStep: stepOrder[currentIndex - 1] });
    }
  },

  completeBooking: () => {
    const state = get();
    const service = state.selectedService!;
    const ref = generateBookingReference(state.transportMode);

    // Calculate seat premiums
    let seatPremiums = 0;
    const seatLabels: string[] = [];
    if (state.seatLayout) {
      state.selectedSeatIds.forEach((sId) => {
        const found = state.seatLayout?.seats.find((s) => s.id === sId);
        if (found) {
          seatPremiums += found.price || 0;
          seatLabels.push(found.label);
        }
      });
    }

    const fare = calculateFare({
      transportMode: state.transportMode,
      baseFarePerPassenger: state.baseFarePerPassenger,
      passengerCount: state.passengerCount,
      seatPremiumsTotal: seatPremiums,
      selectedExtras: state.selectedExtras,
      discountAmount: state.discountAmount
    });

    let serviceName = "";
    let serviceNumber = "";
    let operatorName = "";
    let originName = "";
    let destinationName = "";
    let departureTime = "";
    let arrivalTime = "";

    if (state.transportMode === "train") {
      const train = service as Train;
      serviceName = train.trainName;
      serviceNumber = train.trainNumber;
      operatorName = "Indian Railways";
      const st1 = getStationById(train.originStationId);
      const st2 = getStationById(train.destinationStationId);
      originName = st1 ? `${st1.city} (${st1.code})` : train.originStationId;
      destinationName = st2 ? `${st2.city} (${st2.code})` : train.destinationStationId;
      departureTime = train.departureTime;
      arrivalTime = train.arrivalTime;
    } else if (state.transportMode === "flight") {
      const flight = service as Flight;
      serviceName = `${flight.airlineName} ${flight.flightNumber}`;
      serviceNumber = flight.flightNumber;
      operatorName = flight.airlineName;
      const ap1 = getAirportById(flight.originAirportId);
      const ap2 = getAirportById(flight.destinationAirportId);
      originName = ap1 ? `${ap1.city} (${ap1.iataCode})` : flight.originAirportId;
      destinationName = ap2 ? `${ap2.city} (${ap2.iataCode})` : flight.destinationAirportId;
      departureTime = flight.departureTime;
      arrivalTime = flight.arrivalTime;
    } else {
      const bus = service as Bus;
      serviceName = bus.serviceName;
      const op = getOperatorById(bus.operatorId);
      operatorName = op ? op.name : "Intercity Bus";
      const c1 = getCityById(bus.originCityId);
      const c2 = getCityById(bus.destinationCityId);
      originName = c1 ? c1.name : bus.originCityId;
      destinationName = c2 ? c2.name : bus.destinationCityId;
      departureTime = bus.departureTime;
      arrivalTime = bus.arrivalTime;
    }

    const bookingRecord: Booking = {
      id: `booking-${Date.now()}`,
      bookingReference: ref,
      transportMode: state.transportMode,
      serviceId: service.id,
      serviceName,
      serviceNumber,
      operatorName,
      routeId: service.routeId,
      originName,
      destinationName,
      departureTime,
      arrivalTime,
      journeyDate: new Date().toISOString().split("T")[0],
      travelClass: state.selectedClassOrFamily,
      passengerCount: state.passengerCount,
      passengers: state.passengers.map((p, i) => ({
        ...p,
        seatId: state.selectedSeatIds[i],
        seatLabel: seatLabels[i]
      })),
      passengerIds: state.passengers.map((p) => p.id),
      selectedSeatIds: state.selectedSeatIds,
      selectedSeatLabels: seatLabels,
      boardingPointId: state.boardingPointId,
      droppingPointId: state.droppingPointId,
      selectedExtras: state.selectedExtras,
      fare,
      status: "confirmed",
      createdAt: new Date().toISOString(),
      demoData: true
    };

    saveBookingLocally(bookingRecord);
    set({ confirmedBooking: bookingRecord, currentStep: "confirmation" });
    return bookingRecord;
  },

  resetBooking: () => {
    set({
      isOpen: false,
      currentStep: "seats",
      selectedService: null,
      selectedSeatIds: [],
      passengers: [],
      confirmedBooking: null
    });
  }
}));
