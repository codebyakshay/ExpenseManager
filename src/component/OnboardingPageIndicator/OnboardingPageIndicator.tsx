// src/components/OnboardingPageIndicator.tsx

import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { color } from "../../constant/COLOR";

type Props = {
  total: number;
  currentIndex: number;
};

export function OnboardingPageIndicator({ total, currentIndex }: Props) {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <IndicatorDot key={index} active={index === currentIndex} />
      ))}
    </View>
  );
}

function IndicatorDot({ active }: { active: boolean }) {
  const animatedStyle = useAnimatedStyle(() => ({
    width: withTiming(active ? 28 : 8, { duration: 220 }),
    opacity: withTiming(active ? 1 : 0.4, { duration: 220 }),
  }));

  return (
    <Animated.View
      style={[styles.dot, animatedStyle, active && styles.activeDot]}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#6B7280", // inactive gray
  },
  activeDot: {
    backgroundColor: "#4DA3FF", // primary blue

    shadowColor: color.dark.PrimaryBlueAccent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
});
