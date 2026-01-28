import {
  Platform,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { House, Plus, ChartPie, Settings } from "lucide-react-native";
import { hp, sp, wp } from "../../constant/RESPONSIVE";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { color } from "../../constant/COLOR";
import { isIos } from "../../constant/PLATEFORM";
import ReactNativeHapticFeedback from "react-native-haptic-feedback";
import { haptic } from "../../util/hapitic";

const ICONS: Record<string, any> = {
  Home: House,
  Add: Plus,
  Analytic: ChartPie,
  Setting: Settings,
};

export default function CustomBottomTab({ state, navigation }: any) {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme();

  const height = isIos ? hp * 0.112 : hp * 0.08;

  const bottomPadding =
    Platform.OS === "android" ? Math.max(insets.bottom, 12) : insets.bottom;

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: bottomPadding,
          backgroundColor:
            isDark === "dark"
              ? color.dark.SecondaryBackground
              : color.light.TertiaryBackground,

          borderColor:
            isDark === "dark"
              ? color.dark.TertiaryBackground
              : color.light.TertiaryBackground,

          height: height,
        },
      ]}
    >
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;
        const Icon = ICONS[route.name];

        return (
          <Pressable
            hitSlop={{ top: 30, bottom: 30, left: 10, right: 10 }}
            key={route.key}
            style={[styles.tab]}
            onPress={() => {
              haptic();
              if (!isFocused) navigation.navigate(route.name);
            }}
          >
            {/* Glowing border that casts light onto the icon */}
            {isFocused && (
              <View
                style={{
                  position: "absolute",
                  top: 0,
                  height: "2%",
                  width: "100%",
                  backgroundColor: isDark
                    ? color.dark.PrimaryBlue
                    : color.light.PrimaryBlue,

                  shadowColor: isDark
                    ? color.dark.PrimaryBlueAccent
                    : color.light.PrimaryBlueAccent,
                  shadowOffset: { width: 0, height: 8 },
                  shadowOpacity: 1,
                  shadowRadius: 10,

                  // Android
                  elevation: 20,
                  overflow: "visible",
                  zIndex: 99,
                }}
              />
            )}
            <Icon
              size={24}
              strokeWidth={isFocused ? 2 : 1.5}
              color={
                isFocused
                  ? isDark === "dark"
                    ? color.dark.Warning
                    : color.light.Warning
                  : isDark === "dark"
                  ? color.dark.IconDisabled
                  : color.light.IconDisabled
              }
            />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderTopWidth: 0.5,
  },
  tab: {
    alignItems: "center",
    justifyContent: "center",
    width: wp * 0.15,
    height: "100%",
  },
  label: {
    fontSize: 11,
    color: "#888",
  },
});
