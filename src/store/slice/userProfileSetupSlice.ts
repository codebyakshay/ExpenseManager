// src/store/slice/userProfileSetupSlice.ts

import { StateCreator } from "zustand";
import { CurrencyDataType } from "../../types/CurrencyDataType";
import { LanguageSupportType } from "../../types/LanguageSupportType";
import { GenderOptionType } from "../../screen/OnboardingScreen/ProfileSetupScreen/Step1_Info";
import { ImageProps } from "react-native";

export interface UserProfileSetupSliceType {
  FullName: string | null;
  SelectedGender: GenderOptionType | null;
  profilePictureSource: ImageProps | null;
  isStep1Skipped: boolean | null;
  currencyData: CurrencyDataType | null;
  preferredLanguage: LanguageSupportType | null;
  selectedBudget: number | null;
  isStep3Skipped: boolean | null;
  isNotificationEnabled: boolean | null;

  // Actions
  setFullName: (name: string | null) => void;
  setSelectedGender: (gender: GenderOptionType | null) => void;
  setProfilePictureSource: (source: ImageProps | null) => void;
  setIsStep1Skipped: (isStep1Skipped: boolean | null) => void;
  setCurrencyData: (data: CurrencyDataType | null) => void;
  setPreferredLanguage: (language: LanguageSupportType | null) => void;
  setSelectedBudget: (budget: number | null) => void;
  setIsStep3Skipped: (isStep3Skipped: boolean | null) => void;
  setIsNotificationEnabled: (isNotificationEnabled: boolean | null) => void;
}

export const createUserProfileSetupSlice: StateCreator<
  UserProfileSetupSliceType
> = (set) => ({
  FullName: null,
  SelectedGender: null,
  profilePictureSource: null,
  isStep1Skipped: null,
  currencyData: null,
  preferredLanguage: null,
  selectedBudget: null,
  isStep3Skipped: null,
  isNotificationEnabled: false,

  setFullName: (name) => set({ FullName: name }),
  setSelectedGender: (gender) => set({ SelectedGender: gender }),
  setProfilePictureSource: (source) => set({ profilePictureSource: source }),
  setIsStep1Skipped: (isStep1Skipped) =>
    set({ isStep1Skipped: isStep1Skipped }),
  setCurrencyData: (data) => set({ currencyData: data }),
  setPreferredLanguage: (language) => set({ preferredLanguage: language }),
  setSelectedBudget: (budget) => set({ selectedBudget: budget }),
  setIsStep3Skipped: (isStep3Skipped) =>
    set({ isStep3Skipped: isStep3Skipped }),
  setIsNotificationEnabled: (isNotificationEnabled) =>
    set({ isNotificationEnabled: isNotificationEnabled }),
});
