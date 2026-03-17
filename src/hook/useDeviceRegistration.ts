// src/hook/useDeviceRegistration.ts

import { Platform } from "react-native";
import { mmkv } from "../storage/mmkv";
import { registerDevice } from "../services/deviceService";
import uuid from "react-native-uuid";
import DeviceInfo from "react-native-device-info";

const DEVICE_ID_KEY = "device_id";

export function useDeviceRegistration() {
  function getOrCreateDeviceId() {
    let deviceId = mmkv.getString(DEVICE_ID_KEY);
    if (!deviceId) {
      deviceId = uuid.v4();
      mmkv.set(DEVICE_ID_KEY, deviceId);
    }
    return deviceId;
  }

  async function register(rootKey: string) {
    const deviceId = getOrCreateDeviceId();

    await registerDevice({
      deviceId,
      rootKey,
      platform: Platform.OS as "ios" | "android",
      appVersion: DeviceInfo.getVersion(),
    });

    return deviceId;
  }

  return { register };
}
