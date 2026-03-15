// src/App.tsx
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { hasKey, createKey } from "./util/secureKey";
import { useEffect } from "react";
import { initDatabase } from "./storage/schema";
import { seedLocalCategories } from "./storage/categoryRepo";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { syncAppVersion } from "./util/syncAppVersion";
import RootNavigation from "./navigation/RootNavigation";

function Bootstrap() {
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
      <SafeAreaProvider>
        <Bootstrap />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
