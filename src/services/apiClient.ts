// src/services/apiClient.ts

import { mmkv } from "../storage/mmkv";
import { useAuth } from "../auth/AuthContext";

export async function authFetch(url: string, options: RequestInit = {}) {
  const deviceId = mmkv.getString("device_id");
  const rootKey = mmkv.getString("root_key");

  if (!deviceId || !rootKey) {
    throw new Error("Device not authenticated");
  }

  return fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-device-id": deviceId,
      "x-device-key": rootKey,
      ...(options.headers ?? {}),
    },
  });
}
