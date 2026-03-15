//src/util/secureKey.ts
import ReactNativeBiometrics from "react-native-biometrics";
import { mmkv } from "../storage/mmkv";
import { generateRootKey } from "../security/crypto";

const KEY_NAME = "root_key";
const rnBiometrics = new ReactNativeBiometrics();

export function hasKey() {
  return mmkv.contains(KEY_NAME);
}

export async function createKey() {
  if (mmkv.contains(KEY_NAME)) return;

  const key = await generateRootKey();
  mmkv.set(KEY_NAME, key);
}

export async function unlockKey() {
  const { success } = await rnBiometrics.simplePrompt({
    promptMessage: "Authenticate to unlock",
  });

  if (!success) return null;
  return mmkv.getString(KEY_NAME);
}

export function resetKey() {
  mmkv.delete(KEY_NAME);
}
