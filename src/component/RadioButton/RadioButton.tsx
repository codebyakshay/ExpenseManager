import React, { useEffect } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { color } from "../../constant/COLOR";
import { sp, wp } from "../../constant/RESPONSIVE";

interface RadioButtonProps {
  isSelected: boolean;
  onPress: () => void;
  disabled?: boolean;
}

const RadioButton: React.FC<RadioButtonProps> = ({
  isSelected,
  onPress,
  disabled = false,
}) => {
  const isDark = useColorScheme() === "dark";
  const scale = useSharedValue(isSelected ? 1 : 0);
  const opacity = useSharedValue(isSelected ? 1 : 0);

  useEffect(() => {
    scale.value = withSpring(isSelected ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });
    opacity.value = withSpring(isSelected ? 1 : 0);
  }, [isSelected, scale, opacity]);

  const animatedInnerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      disabled={disabled}
      hitSlop={{ top: 20, left: 20, bottom: 20, right: 20 }}
      style={[
        styles.outerCircle,
        {
          borderColor: isDark
            ? color.dark.SecondaryText
            : color.light.SecondaryText,
        },
        isSelected && {
          borderColor: isDark ? color.dark.Golden : color.light.Golden,
        },
        disabled && { opacity: 0.5 },
      ]}
    >
      <Animated.View
        style={[
          styles.innerCircle,
          {
            backgroundColor: isDark ? color.dark.Golden : color.light.Golden,
          },
          animatedInnerStyle,
        ]}
      />
    </TouchableOpacity>
  );
};

export default RadioButton;

const styles = StyleSheet.create({
  outerCircle: {
    width: wp * 0.04,
    height: wp * 0.04,
    borderRadius: 999,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  innerCircle: {
    width: wp * 0.02,
    height: wp * 0.02,
    borderRadius: 999,
  },
});
