// src/auth/AuthContext.tsx
import React, { createContext, useContext, useState } from "react";

type AuthContextType = {
  rootKey: string | null;
  unlockWithKey: (key: string) => void;
  lock: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [rootKey, setRootKey] = useState<string | null>(null);

  return (
    <AuthContext.Provider
      value={{
        rootKey,
        unlockWithKey: setRootKey,
        lock: () => setRootKey(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthContext missing");
  return ctx;
}
