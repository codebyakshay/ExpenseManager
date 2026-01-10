// src/services/deviceService.ts

import { Platform } from "react-native";

export async function registerDevice(payload: {
  deviceId: string;
  rootKey: string;
  appVersion: string;
}) {
  console.log({
    deviceId: payload.deviceId,
    rootKey: payload.rootKey,
    platform: Platform.OS,
    appVersion: payload.appVersion,
  });
  const res = await fetch("http://192.168.29.58:4000/api/devices/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      deviceId: payload.deviceId,
      rootKey: payload.rootKey,
      platform: Platform.OS,
      appVersion: payload.appVersion,
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message ?? "Device registration failed");
  }
}
