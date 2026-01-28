import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomStack from "./BottomStack";
import ProfileScreen from "../screen/STACKS/ProfileScreen/ProfileScreen";
import ExportDataScreen from "../screen/STACKS/ExportDataScreen/ExportDataScreen";
import TransactionDetailScreen from "../screen/STACKS/TransactionDetailScreen/TransactionDetailScreen";

const Stack = createNativeStackNavigator();

export default function Authenticated() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Main" component={BottomStack} />

      <Stack.Screen
        name="Transaction Detail"
        component={TransactionDetailScreen}
      />

      <Stack.Screen name="Profile" component={ProfileScreen} />

      <Stack.Screen name="ExportData" component={ExportDataScreen} />
    </Stack.Navigator>
  );
}
