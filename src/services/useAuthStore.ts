import { create } from "zustand";
import { persist } from "zustand/middleware";
import { loginUser, registerUser } from "./authService";
import { User } from "@/types";

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create(
  persist<AuthState>(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const res = await loginUser({ email, password });
          set({ user: res.user, token: res.token, isLoading: false });
        } catch (error: any) {
          set({ isLoading: false });
          throw error;
        }
      },
      register: async (data) => {
        set({ isLoading: true });
        try {
          await registerUser(data);
          set({ isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      logout: () => set({ user: null, token: null, isLoading: false }),
    }),
    { name: "nextcart-auth" }
  )
);