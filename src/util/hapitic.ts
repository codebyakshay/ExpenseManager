import ReactNativeHapticFeedback from "react-native-haptic-feedback";

// Optional configuration
const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

/**
 * Let button and funcation use native haptic feedback
 *
 */

export function haptic() {
  ReactNativeHapticFeedback.trigger("selection", options);
}
