import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screen/HomeScreen/HomeScreen";
import BottomStack from "./BottomStack";

const Stack = createNativeStackNavigator();

export default function Authenticated() {
  return <BottomStack />;
}
