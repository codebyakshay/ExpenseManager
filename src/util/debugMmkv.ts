import { mmkv } from "../storage/mmkv";

export function dumpMMKV() {
  try {
    const keys = mmkv.getAllKeys();

    const dump: Record<string, any> = {};

    keys.forEach((key) => {
      // Try each type
      const str = mmkv.getString(key);
      if (str !== undefined) {
        dump[key] = str;
        return;
      }

      const num = mmkv.getNumber(key);
      if (num !== undefined) {
        dump[key] = num;
        return;
      }

      const bool = mmkv.getBoolean(key);
      if (bool !== undefined) {
        dump[key] = bool;
        return;
      }

      dump[key] = null;
    });

    console.log("🧠 MMKV DUMP ↓↓↓");
    console.table(dump);

    return dump;
  } catch (e) {
    console.error("MMKV dump failed", e);
    return null;
  }
}
