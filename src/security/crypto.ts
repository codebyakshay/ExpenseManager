// src/security/crypto.ts
import { rnBiometrics } from "./biometrics";

export async function generateRootKey(): Promise<string> {
  const { publicKey } = await rnBiometrics.createKeys();
  return publicKey;
}
