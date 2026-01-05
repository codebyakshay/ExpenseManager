// src/App.tsx
import { GestureHandlerRootView } from "react-native-gesture-handler";

import RootNavigation from "./navigation/RootNavigation";
import { useSecureKey } from "./hook/useSecureKey";
import { useEffect } from "react";
import { AuthProvider } from "./auth/AuthContext";
import { initDatabase } from "./storage/schema";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { createCategory } from "./storage/categoryRepo";

function Bootstrap() {
  const { hasKey, createKey } = useSecureKey();

  useEffect(() => {
    (async () => {
      if (!hasKey()) {
        await createKey();
      }
      await initDatabase();
    })();
  }, []);

  return <RootNavigation />;
}

export default function App() {
  return (
    <AuthProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <Bootstrap />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </AuthProvider>
  );
}
