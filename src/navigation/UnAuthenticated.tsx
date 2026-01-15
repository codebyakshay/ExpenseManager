import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screen/LoginScreen/LoginScreen";
import OnboardingScreen from "../screen/OnboardingScreen/OnboardingScreen";
import { mmkv } from "../storage/mmkv";

const Stack = createNativeStackNavigator();

export default function UnAuthenticated() {
  const showOnboarding = !mmkv.getBoolean("hasCompletedOnboarding");

  return (
    <Stack.Navigator
      initialRouteName={showOnboarding ? "Onboarding" : "Login"}
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}
