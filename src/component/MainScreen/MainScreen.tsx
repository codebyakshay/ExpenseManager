import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React from "react";
import { hp, wp } from "../../constant/RESPONSIVE";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { color } from "../../constant/COLOR";
import { isIos } from "../../constant/PLATEFORM";

export default function MainScreen({ children }: React.PropsWithChildren) {
  const isDark = useColorScheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor:
            isDark === "dark"
              ? color.dark.PrimaryBackground
              : color.light.PrimaryBackground,

          paddingTop: isIos ? insets.top : hp * 0.01,
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    // alignItems: "center",
    paddingHorizontal: wp * 0.04,
  },
});
