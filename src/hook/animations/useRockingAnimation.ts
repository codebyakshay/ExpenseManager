import { useEffect } from "react";
import {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

interface RockingAnimationProps {
  initialRotation: number;
  rotationRange: [number, number];
  duration: number;
}

/**
 * A custom hook that provides a rocking (back and forth) rotation animation.
 *
 * @param initialRotation - The starting rotation value in degrees.
 * @param rotationRange - A tuple containing the [min, max] rotation values in degrees.
 * @param duration - The duration of each movement in the sequence.
 * @returns An object containing the `animatedStyle` and the `rotation` shared value.
 */
export const useRockingAnimation = ({
  initialRotation,
  rotationRange,
  duration,
}: RockingAnimationProps) => {
  const rotation = useSharedValue(initialRotation);

  useEffect(() => {
    rotation.value = withRepeat(
      withSequence(
        withTiming(rotationRange[0], { duration }),
        withTiming(rotationRange[1], { duration }),
      ),
      -1,
      true,
    );
  }, [rotation, rotationRange, duration]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }],
    };
  });

  return { animatedStyle, rotation };
};
