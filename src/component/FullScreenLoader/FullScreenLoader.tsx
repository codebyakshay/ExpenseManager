import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Dimensions, Animated } from "react-native";
import LottieView from "lottie-react-native";

type Props = {
  visible: boolean;
  text?: string;
};

export function FullScreenLoader({ visible, text }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const [shouldRender, setShouldRender] = useState(visible);

  useEffect(() => {
    if (visible) {
      setShouldRender(true);
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        setShouldRender(false);
      });
    }
  }, [visible]);

  if (!shouldRender) return null;

  return (
    <Animated.View style={[styles.overlay, { opacity }]}>
      <LottieView
        source={require("../../../assets/lottie/Star-Loader-2.lottie")}
        autoPlay
        loop
        style={styles.lottie}
      />
      {text && <Text style={styles.text}>{text}</Text>}
    </Animated.View>
  );
}

export const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },

  lottie: {
    width: 220,
    height: 220,
  },

  text: {
    marginTop: 16,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
});
