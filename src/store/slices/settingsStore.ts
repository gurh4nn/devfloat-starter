import { create } from "zustand";

type SettingsState = {
  theme: "light" | "dark";
  language: string;
  setTheme: (theme: "light" | "dark") => void;
  setLanguage: (lang: string) => void;
};

export const useSettingsStore = create<SettingsState>((set) => ({
  theme: "light",
  language: "en",
  setTheme: (theme) => set({ theme }),
  setLanguage: (lang) => set({ language: lang }),
}));
