import { useEffect } from "react";
import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  interpolate,
  WithSpringConfig,
  SharedValue,
} from "react-native-reanimated";

interface EntranceAnimationProps {
  initialY: number;
  targetY?: number;
  delay?: number;
  springConfig?: WithSpringConfig;
  rotation?: SharedValue<number>;
}

/**
 * A custom hook that provides a staggered entrance animation (translateY + opacity).
 *
 * @param initialY - The starting Y position in pixels.
 * @param targetY - The final Y position (default: 0).
 * @param delay - The delay before starting the animation in ms (default: 0).
 * @param springConfig - Optional configuration for the spring animation.
 * @returns An object containing the `animatedStyle` and the `translateY` shared value.
 */
export const useEntranceAnimation = ({
  initialY,
  targetY = 0,
  delay = 0,
  springConfig = { damping: 12 },
  rotation,
}: EntranceAnimationProps) => {
  const translateY = useSharedValue(initialY);

  useEffect(() => {
    translateY.value = withDelay(delay, withSpring(targetY, springConfig));
  }, [initialY, targetY, delay, springConfig, translateY]);

  const animatedStyle = useAnimatedStyle(() => {
    // Ensure interpolation works regardless of whether initialY < targetY or vice versa
    const inputRange =
      initialY < targetY ? [initialY, targetY] : [targetY, initialY];
    const outputRange = initialY < targetY ? [0, 1] : [1, 0];

    const transform: any[] = [{ translateY: translateY.value }];

    if (rotation) {
      transform.push({ rotate: `${rotation.value}deg` });
    }

    return {
      transform,
      opacity: interpolate(translateY.value, inputRange, outputRange),
    };
  });

  return { animatedStyle, translateY };
};
