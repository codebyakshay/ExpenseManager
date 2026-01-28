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

export type AppState = UserProfileSetupSliceType &
  TransactionSliceType &
  AppSliceType;

export const useAppStore = create<AppState>()(
  persist(
    (...a) => ({
      ...createUserProfileSetupSlice(...a),
      ...createTransactionSlice(...a),
      ...createAppSlice(...a),
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => mmkvStorage),
    },
  ),
);
