import React, { useEffect } from "react";
import { Pressable, StyleSheet, useColorScheme } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";
import { color } from "../../constant/COLOR";
import { hp, wp } from "../../constant/RESPONSIVE";

interface CustomSwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  activeColor?: string;
}

const SWITCH_WIDTH = wp * 0.12;
const SWITCH_HEIGHT = hp * 0.035;
const THUMB_SIZE = hp * 0.028;
const PADDING = (SWITCH_HEIGHT - THUMB_SIZE) / 2;

export default function CustomSwitch({
  value,
  onValueChange,
  activeColor,
}: CustomSwitchProps) {
  const isDark = useColorScheme() === "dark";
  const translateX = useSharedValue(
    value ? SWITCH_WIDTH - THUMB_SIZE - PADDING * 2 : 0,
  );
  const progress = useSharedValue(value ? 1 : 0);

  const defaultActiveColor =
    activeColor || (isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue);
  const inactiveColor = isDark ? "#2A353D" : "#EDEFF2";

  useEffect(() => {
    translateX.value = withSpring(
      value ? SWITCH_WIDTH - THUMB_SIZE - PADDING * 2 : 0,
      { damping: 15, stiffness: 120 },
    );
    progress.value = withTiming(value ? 1 : 0, { duration: 250 });
  }, [value]);

  const trackStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      [inactiveColor, defaultActiveColor],
    );
    return { backgroundColor };
  });

  const thumbStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      hitSlop={{ top: 15, right: 15, bottom: 15, left: 15 }}
    >
      <Animated.View style={[styles.track, trackStyle]}>
        <Animated.View style={[styles.thumb, thumbStyle]} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: SWITCH_WIDTH,
    height: SWITCH_HEIGHT,
    borderRadius: SWITCH_HEIGHT / 2,
    padding: PADDING,
    justifyContent: "center",
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: "#FFFFFF",
    // Subtle shadow for premium feel
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2.5,
    elevation: 3,
  },
});
