import { create } from "zustand";

interface AuthStore {
    token: string | null;
    userEmail: string | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: null,
  userEmail: null,
  isAuthenticated: false,

  login: async (email, password) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (!email || !password) {
      throw new Error("Email and password are required.");
    }

    const simulatedToken = `demo-token-${Date.now()}`;

    set({
      token: simulatedToken,
      userEmail: email,
      isAuthenticated: true,
    });
  },

  logout: () => {
    set({
      token: null,
      userEmail: null,
      isAuthenticated: false,
    });
  },
}));