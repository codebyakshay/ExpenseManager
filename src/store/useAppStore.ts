// src/store/useAppStore.ts

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  createUserProfileSetupSlice,
  UserProfileSetupSliceType,
} from "./slice/userProfileSetupSlice";
import mmkvStorage from "./storage";
import {
  createTransactionSlice,
  TransactionSliceType,
} from "./slice/transactionSlice";
import { createAppSlice, AppSliceType } from "./slice/appSlice";
import { createAuthSlice, AuthSliceType } from "./slice/authSlice";

export type AppState = UserProfileSetupSliceType &
  TransactionSliceType &
  AppSliceType &
  AuthSliceType;

export const useAppStore = create<AppState>()(
  persist(
    (...a) => ({
      ...createUserProfileSetupSlice(...a),
      ...createTransactionSlice(...a),
      ...createAppSlice(...a),
      ...createAuthSlice(...a),
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => mmkvStorage),
      partialize: (state) => {
        // Exclude rootKey from persistence (security)
        const { rootKey, ...rest } = state;
        return rest;
      },
    },
  ),
);
