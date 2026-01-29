import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  cancelAnimation,
  interpolate,
  Easing,
  SharedValue,
} from "react-native-reanimated";
import { useColorScheme, View } from "react-native";
import { ReactNode, useEffect, memo } from "react";
import { wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { styles } from "./RippleAnimationBiomatrics.styles";

const SIZE = wp * 0.3;

interface RippleAnimationBiomatricsType {
  children: ReactNode;
  active?: boolean;
}

interface RippleRingProps {
  index: number;
  progress: SharedValue<number>;
  backgroundColor: string;
}

const RippleRing = memo(function RippleRing({
  index,
  progress,
  backgroundColor,
}: RippleRingProps) {
  const delay = index * 1.2;

  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(progress.value, [delay, 1], [0.3, 1.8], "clamp");

    const opacity = interpolate(progress.value, [delay, 1], [0.25, 0], "clamp");

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  return (
    <Animated.View
      style={[styles.ripple, { backgroundColor }, animatedStyle]}
    />
  );
});

const RINGS = [0, 1];

function RippleAnimationBiomatrics({
  children,
  active = true,
}: RippleAnimationBiomatricsType) {
  const isDark = useColorScheme() === "dark";

  const progress = useSharedValue(0);

  const ringColor = isDark
    ? color.dark.PrimaryBlueAccent
    : color.light.PrimaryBlueAccent;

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
      {RINGS.map((i) => (
        <RippleRing
          key={i}
          index={i}
          progress={progress}
          backgroundColor={ringColor}
        />
      ))}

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

export default memo(RippleAnimationBiomatrics);
