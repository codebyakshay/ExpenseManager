import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  cancelAnimation,
  interpolate,
  Extrapolate,
  Easing,
} from "react-native-reanimated";

import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React, { ReactNode, useEffect } from "react";
import { hp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";

const SIZE = wp * 0.3;

interface RippleAnimationBiomatricsType {
  children: ReactNode;
}

interface RippleAnimationBiomatricsType {
  children: ReactNode;
  active?: boolean; // controls pulse
}

const RINGS = [0, 1];

export default function RippleAnimationBiomatrics({
  children,
  active = true,
}: RippleAnimationBiomatricsType) {
  const isDark = useColorScheme() === "dark";

  const progress = useSharedValue(0);

  useEffect(() => {
    if (active) {
      progress.value = 0;
      progress.value = withRepeat(
        withTiming(1, {
          duration: 3000,
          easing: Easing.out(Easing.ease),
        }),
        -1,
        false,
      );
    } else {
      cancelAnimation(progress);
      progress.value = 0;
    }
  }, [active]);

  return (
    <View style={styles.wrapper}>
      {/* Ripple rings BEHIND */}
      {RINGS.map((i) => {
        const animatedStyle = useAnimatedStyle(() => {
          const delay = i * 1.6;

          const scale = interpolate(
            progress.value,
            [delay, 1],
            [0.3, 1.8],
            Extrapolate.CLAMP,
          );

          const opacity = interpolate(
            progress.value,
            [delay, 1],
            [0.25, 0],
            Extrapolate.CLAMP,
          );

          return {
            transform: [{ scale }],
            opacity,
          };
        });

        return (
          <Animated.View
            key={i}
            style={[
              styles.ripple,
              {
                backgroundColor: isDark
                  ? color.dark.PrimaryBlueAccent
                  : color.light.PrimaryBlueAccent,
              },
              animatedStyle,
            ]}
          />
        );
      })}

      {/* FOREGROUND biometric circle */}
      <View
        style={[
          styles.biomatricIconContainer,
          {
            backgroundColor: isDark
              ? color.dark.SecondaryBackground
              : color.light.SecondaryBackground,
            shadowColor: isDark
              ? color.dark.ShadowColor
              : color.light.ShadowColor,
          },
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: "center",
    alignItems: "center",
    marginVertical: wp * 0.05,
    // backgroundColor: "white",
  },
  biomatricIconContainer: {
    width: SIZE,
    height: SIZE,
    marginVertical: hp * 0.03,

    justifyContent: "center",
    alignItems: "center",

    borderRadius: 999,

    elevation: 5,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,

    overflow: "visible",
  },

  ripple: {
    position: "absolute",
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
  },
});
