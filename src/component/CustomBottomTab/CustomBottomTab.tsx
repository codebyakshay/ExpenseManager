import {
  Platform,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { House, Plus, ChartPie, Settings } from "lucide-react-native";
import { hp, wp } from "../../constant/RESPONSIVE";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { color } from "../../constant/COLOR";
import { isIos } from "../../constant/PLATEFORM";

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
    Platform.OS === "android"
      ? Math.max(insets.bottom, 12) // 👈 minimum padding
      : insets.bottom;

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: bottomPadding,
          backgroundColor:
            isDark === "dark"
              ? color.dark.SecondaryBackground
              : color.light.SecondaryBackground,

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
            key={route.key}
            style={[styles.tab]}
            onPress={() => {
              if (!isFocused) navigation.navigate(route.name);
            }}
          >
            <Icon
              size={24}
              strokeWidth={isFocused ? 2 : 1.5}
              color={
                isFocused
                  ? isDark === "dark"
                    ? color.dark.IconPrimary
                    : color.light.IconPrimary
                  : isDark === "dark"
                  ? color.dark.IconSecondary
                  : color.light.IconSecondary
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
    paddingVertical: 10,
    borderTopWidth: 0.5,
  },
  tab: {
    alignItems: "center",
    justifyContent: "center",
    width: wp * 0.13,
  },
  label: {
    fontSize: 11,
    color: "#888",
  },
});
