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

export type AppState = UserProfileSetupSliceType & TransactionSliceType;

export const useAppStore = create<AppState>()(
  persist(
    (...a) => ({
      ...createUserProfileSetupSlice(...a),
      ...createTransactionSlice(...a),
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => mmkvStorage),
    },
  ),
);
