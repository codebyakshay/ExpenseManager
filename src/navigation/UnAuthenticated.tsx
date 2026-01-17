import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { mmkv } from "../storage/mmkv";

import LoginScreen from "../screen/LoginScreen/LoginScreen";
import OnboardingScreen from "../screen/OnboardingScreen/OnboardingScreen";
import Step1_Info from "../screen/OnboardingScreen/ProfileSetupScreen/Step1_Info";
import Step2_Preferences from "../screen/OnboardingScreen/ProfileSetupScreen/Step2_Preferences";
import Step3_Budget from "../screen/OnboardingScreen/ProfileSetupScreen/Step3_Budget";
import Step4_Success from "../screen/OnboardingScreen/ProfileSetupScreen/Step4_Success";

const Stack = createNativeStackNavigator();

export default function UnAuthenticated() {
  const hasCompletedOnboarding = mmkv.getBoolean("hasCompletedOnboarding");
  const hasCompletedProfileSetup = mmkv.getBoolean("hasCompletedProfileSetup");

  const getInitialRoute = () => {
    if (!hasCompletedOnboarding) return "Onboarding";
    if (!hasCompletedProfileSetup) return "ProfileSetupScreen_1";
    return "Login";
  };

  return (
    <Stack.Navigator
      initialRouteName={getInitialRoute()}
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />

      <Stack.Screen name="ProfileSetupScreen_1" component={Step1_Info} />
      <Stack.Screen name="ProfileSetupScreen_2" component={Step2_Preferences} />
      <Stack.Screen name="ProfileSetupScreen_3" component={Step3_Budget} />
      <Stack.Screen name="ProfileSetupScreen_4" component={Step4_Success} />

      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}
