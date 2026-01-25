import DeviceInfo from "react-native-device-info";
import { mmkv } from "../storage/mmkv";

const APP_VERSION_KEY = "app_version";

/**
 * Checks if the current app version matches the version stored in MMKV.
 * If there's a mismatch (e.g., after an update), it updates MMKV and returns true.
 * @returns {boolean} True if a version change was detected, false otherwise.
 */
export function syncAppVersion() {
  const currentVersion = DeviceInfo.getVersion();
  const stored = mmkv.getString(APP_VERSION_KEY);

  if (currentVersion !== stored) {
    console.log(`🚀 App Updated: ${stored ?? "none"} → ${currentVersion}`);
    mmkv.set(APP_VERSION_KEY, currentVersion);
  }
}
