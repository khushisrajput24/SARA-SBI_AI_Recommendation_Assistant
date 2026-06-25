import { create } from "zustand";

interface AuthState {
  isAuthenticated: boolean;
  customerId: string;
  login: (id: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  customerId: "",

  login: (id) =>
    set({
      isAuthenticated: true,
      customerId: id,
    }),

  logout: () =>
    set({
      isAuthenticated: false,
      customerId: "",
    }),
}));