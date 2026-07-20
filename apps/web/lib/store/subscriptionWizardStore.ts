import { create } from "zustand";

// Client-only state for the multi-step "Set up a subscription" wizard
// (Parameters -> Diet -> Chefs -> Schedule -> Checkout). Kept in Zustand,
// mirroring the existing cartStore/userStore pattern, so each step page can
// read/write the same in-progress selection without prop drilling or a
// server round-trip until the final checkout submit.

export type MealType = "breakfast" | "lunch" | "dinner";
export type DeliveryModel = "hyperlocal" | "self-pickup";
export type PrimaryDiet = "vegetarian" | "vegan" | "eggetarian" | "omnivore";
export type DayStatus = "active" | "paused" | "skipped";
export type PaymentMethod = "saved-upi" | "new";

export interface ScheduleDay {
  day: string;
  date: string;
  status: DayStatus;
}

const DEFAULT_SCHEDULE: ScheduleDay[] = [
  { day: "Monday", date: "12 May", status: "active" },
  { day: "Tuesday", date: "13 May", status: "active" },
  { day: "Wednesday", date: "14 May", status: "skipped" },
  { day: "Thursday", date: "15 May", status: "active" },
  { day: "Friday", date: "16 May", status: "active" },
];

interface SubscriptionWizardState {
  mealsPerWeek: number;
  mealType: MealType;
  deliveryModel: DeliveryModel;
  primaryDiet: PrimaryDiet;
  favoriteDish: string;
  hasAllergies: boolean;
  allergies: string;
  selectedChefId: string | null;

  schedule: ScheduleDay[];
  highProteinSaturdayAdded: boolean;

  addGingerHoneyZest: boolean;
  paymentMethod: PaymentMethod;

  setMealsPerWeek: (value: number) => void;
  setMealType: (value: MealType) => void;
  setDeliveryModel: (value: DeliveryModel) => void;
  setPrimaryDiet: (value: PrimaryDiet) => void;
  setFavoriteDish: (value: string) => void;
  setHasAllergies: (value: boolean) => void;
  setAllergies: (value: string) => void;
  setSelectedChefId: (value: string | null) => void;

  setDayStatus: (day: string, status: DayStatus) => void;
  acceptHighProteinSaturday: () => void;

  setAddGingerHoneyZest: (value: boolean) => void;
  setPaymentMethod: (value: PaymentMethod) => void;
}

export const useSubscriptionWizardStore = create<SubscriptionWizardState>((set) => ({
  mealsPerWeek: 5,
  mealType: "lunch",
  deliveryModel: "hyperlocal",
  primaryDiet: "vegetarian",
  favoriteDish: "",
  hasAllergies: false,
  allergies: "",
  selectedChefId: null,

  schedule: DEFAULT_SCHEDULE,
  highProteinSaturdayAdded: false,

  addGingerHoneyZest: false,
  paymentMethod: "saved-upi",

  setMealsPerWeek: (value) => set({ mealsPerWeek: value }),
  setMealType: (value) => set({ mealType: value }),
  setDeliveryModel: (value) => set({ deliveryModel: value }),
  setPrimaryDiet: (value) => set({ primaryDiet: value }),
  setFavoriteDish: (value) => set({ favoriteDish: value }),
  setHasAllergies: (value) => set({ hasAllergies: value }),
  setAllergies: (value) => set({ allergies: value }),
  setSelectedChefId: (value) => set({ selectedChefId: value }),

  setDayStatus: (day, status) =>
    set((state) => ({
      schedule: state.schedule.map((d) => (d.day === day ? { ...d, status } : d)),
    })),
  acceptHighProteinSaturday: () => set({ highProteinSaturdayAdded: true }),

  setAddGingerHoneyZest: (value) => set({ addGingerHoneyZest: value }),
  setPaymentMethod: (value) => set({ paymentMethod: value }),
}));
