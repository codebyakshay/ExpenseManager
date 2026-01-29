import { KeyboardProvider } from "react-native-keyboard-controller";
import { NavigationContainer } from "@react-navigation/native";
import { useAppStore } from "../store/useAppStore";
import UnAuthenticated from "./UnAuthenticated";
import Authenticated from "./Authenticated";

export default function RootNavigation() {
  const rootKey = useAppStore((state) => state.rootKey);

  return (
    <NavigationContainer>
      <KeyboardProvider>
        {rootKey ? <Authenticated /> : <UnAuthenticated />}
      </KeyboardProvider>
    </NavigationContainer>
  );
}
