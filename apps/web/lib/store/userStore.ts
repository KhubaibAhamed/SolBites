import { create } from "zustand";
import type { UserRole } from "@/lib/types/database.types";

export interface AppUser {
  authId: string; // Supabase auth.users.id (uuid)
  userId: number; // public.users.user_id
  name: string;
  email: string;
  role: UserRole;
}

interface UserState {
  user: AppUser | null;
  isLoading: boolean;
  setUser: (user: AppUser | null) => void;
  setLoading: (loading: boolean) => void;
}

// Global client state for the signed-in identity. Populated by
// components/shared/AuthProvider.tsx, which listens to Supabase's
// onAuthStateChange and keeps this store in sync — nothing else in the
// app should write to this store directly.
export const useUserStore = create<UserState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
}));
