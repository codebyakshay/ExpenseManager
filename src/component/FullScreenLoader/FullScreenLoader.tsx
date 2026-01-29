import React, { useEffect, useRef, useState } from "react";
import {
  Text,
  StyleSheet,
  Animated,
  Modal,
  useColorScheme,
} from "react-native";
import LottieView from "lottie-react-native";
import { fs, hp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";

type Props = {
  visible: boolean;
  text?: string;
};

export function FullScreenLoader({ visible, text }: Props) {
  const isDark = useColorScheme() === "dark";

  const opacity = useRef(new Animated.Value(0)).current;
  const lottieRef = useRef<LottieView>(null);
  const [render, setRender] = useState(visible);

  useEffect(() => {
    if (visible) {
      setRender(true);
      // Brief delay to ensure ref is attached before playing
      setTimeout(() => {
        lottieRef.current?.play();
      }, 100);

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
        setRender(false);
        lottieRef.current?.pause();
      });
    }
  }, [visible]);

  if (!render) return null;

  return (
    <Modal visible transparent animationType="none" statusBarTranslucent>
      <Animated.View style={[styles.overlay, { opacity }]}>
        <LottieView
          ref={lottieRef}
          source={require("../../../assets/lottie/Star-Loader-2.lottie")}
          autoPlay={false}
          loop
          style={styles.lottie}
        />
        {text && (
          <Text
            style={[
              styles.text,
              {
                color: isDark
                  ? color.dark.PrimaryBlueSoft
                  : color.light.PrimaryBlueSoft,
              },
            ]}
          >
            {text}
          </Text>
        )}
      </Animated.View>
    </Modal>
  );
}

export const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
    height: hp,
    width: wp,
  },

  lottie: {
    width: wp * 0.9,
    height: hp * 0.2,
  },

  text: {
    fontSize: fs * 17,
    fontWeight: "600",
    textAlign: "center",
  },
});
