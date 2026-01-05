import { KeyboardProvider } from "react-native-keyboard-controller";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UnAuthenticated from "./UnAuthenticated";
import Authenticated from "./Authenticated";
import { useAuth } from "../auth/AuthContext";

const Stack = createNativeStackNavigator();

export default function RootNavigation() {
  const { rootKey } = useAuth();

  return (
    <NavigationContainer>
      <KeyboardProvider>
        {rootKey ? <Authenticated /> : <UnAuthenticated />}
      </KeyboardProvider>
    </NavigationContainer>
  );
}
