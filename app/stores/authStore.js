// stores/authStore.js
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  login: (userData) => set({ user: userData }), // User object save karega
  logout: () => set({ user: null }),
}));