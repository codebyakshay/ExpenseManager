// src/App.tsx
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSecureKey } from "./hook/useSecureKey";
import { useEffect } from "react";
import { AuthProvider } from "./auth/AuthContext";
import { initDatabase } from "./storage/schema";
import { seedLocalCategories } from "./storage/categoryRepo";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { syncAppVersion } from "./util/syncAppVersion";
import RootNavigation from "./navigation/RootNavigation";

function Bootstrap() {
  const { hasKey, createKey } = useSecureKey();

  useEffect(() => {
    (async () => {
      syncAppVersion();

      if (!hasKey()) {
        await createKey();
      }
      await initDatabase();
      await seedLocalCategories();
    })();
  }, []);

  return <RootNavigation />;
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <SafeAreaProvider>
          <Bootstrap />
        </SafeAreaProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
