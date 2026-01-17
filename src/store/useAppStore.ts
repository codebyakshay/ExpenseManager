// src/store/useAppStore.ts

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  createUserProfileSetupSlice,
  UserProfileSetupSliceType,
} from "./slice/userProfileSetupSlice";
import mmkvStorage from "./storage";

export type AppState = UserProfileSetupSliceType /* & OtherSlices */;

export const useAppStore = create<AppState>()(
  persist(
    (...a) => ({
      ...createUserProfileSetupSlice(...a),
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => mmkvStorage),
    },
  ),
);
