
import { useSettingsStore } from "./slices/settingsStore";

export const stores = {
  settings: useSettingsStore,
};

export type Stores = {
  settings: typeof useSettingsStore;
};
