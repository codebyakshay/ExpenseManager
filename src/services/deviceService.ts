import { API_URL, API_REGISTRATION_SECRET } from "@env";
import { authFetch } from "./apiClient";

export interface StorageStatusResponse {
  status: string;
  limit_bytes: number;
  used_bytes: number;
  remaining_bytes: number;
  storageData: {
    id: number;
    name: string;
    color: string;
    valueBytes: number;
  }[];
}

export async function registerDevice(payload: {
  deviceId: string;
  rootKey: string;
  platform: string;
  appVersion: string;
}) {
  const res = await fetch(`${API_URL}/api/devices/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-registration-secret": API_REGISTRATION_SECRET,
    },
    body: JSON.stringify({
      deviceId: payload.deviceId,
      rootKey: payload.rootKey,
      platform: payload.platform,
      appVersion: payload.appVersion,
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message ?? "Device registration failed");
  }
}

export async function getStorageStatus(): Promise<StorageStatusResponse> {
  const res = await authFetch(`${API_URL}/api/devices/storage-status`);

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message ?? "Failed to fetch storage status");
  }

  return res.json();
}
