import { StyleSheet, Text, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screen/HomeScreen/HomeScreen";
import AddExpenseScreen from "../screen/AddExpenseScreen/AddExpenseScreen";
import AnalyticScreen from "../screen/AnalyticScreen/AnalyticScreen";
import SettingScreen from "../screen/SettingScreen/SettingScreen";
import CustomBottomTab from "../component/CustomBottomTab/CustomBottomTab";

const Tab = createBottomTabNavigator();

export default function BottomStack() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomBottomTab {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      {/*  */}

      {/*  */}
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Add" component={AddExpenseScreen} />
      <Tab.Screen name="Analytic" component={AnalyticScreen} />
      <Tab.Screen name="Setting" component={SettingScreen} />
      {/*  */}

      {/*  */}
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({});
