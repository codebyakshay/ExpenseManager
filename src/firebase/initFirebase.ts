// src/firebase/initFirebase.ts
import { getApp } from "@react-native-firebase/app";

export function getFirebaseApp() {
  try {
    return getApp();
  } catch (e) {
    console.error("Firebase app not initialized natively", e);
    throw e;
  }
}
