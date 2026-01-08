// src/constant/CATEGORYICONS.ts

import {
  HouseHeart,
  ReceiptText,
  BusFront,
  UtensilsCrossed,
  HeartPlus,
  Ambulance,
  SprayCan,
  Shirt,
  CreditCard,
  BookText,
  Projector,
  PawPrint,
  Gift,
  Snail,
} from "lucide-react-native";

export const CATEGORY_ICONS = {
  HouseHeart,
  ReceiptText,
  BusFront,
  UtensilsCrossed,
  HeartPlus,
  Ambulance,
  SprayCan,
  Shirt,
  CreditCard,
  BookText,
  Projector,
  PawPrint,
  Gift,
  Snail,
} as const;

export type CategoryIconName = keyof typeof CATEGORY_ICONS;
