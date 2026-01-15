import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { fs, hp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { onboardingSlidesType } from "./OnboardingScreen";

export default function OnboardCenterCard({
  id,
  mainHeading,
  secondaryHeading,
  primaryCircleIcon,
  secondaryCircleIcon,
}: onboardingSlidesType) {
  const isDark = useColorScheme() === "dark";

  return (
    <View style={styles.onboardingCardContainer}>
      <View
        style={[
          styles.innerCircle,
          {
            shadowColor: isDark
              ? color.dark.ShadowColor
              : color.light.ShadowColor,
          },
        ]}
      >
        {primaryCircleIcon}
        <View
          style={[
            styles.outterCircle,
            {
              shadowColor: isDark
                ? color.dark.PrimaryBlueSoft
                : color.light.PrimaryBlueSoft,
            },
          ]}
        >
          {secondaryCircleIcon}
        </View>
      </View>

      <View style={styles.textContainer}>
        <View style={styles.mainTitleContainer}>
          <Text
            style={[
              styles.mainTitleTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryText
                  : color.light.PrimaryText,
              },
            ]}
          >
            {mainHeading}
          </Text>
        </View>

        <View style={styles.secondaryTitleContainer}>
          <Text
            style={[
              styles.secondaryTitleTextStyle,
              {
                color: isDark
                  ? color.dark.SecondaryText
                  : color.light.SecondaryText,
              },
            ]}
          >
            {secondaryHeading}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  onboardingCardContainer: {
    width: wp,
    justifyContent: "center",
  },

  innerCircle: {
    width: wp * 0.6,
    height: wp * 0.6,
    backgroundColor: "white",
    borderRadius: 599,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    zIndex: -1,

    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 5,
  },

  outterCircle: {
    backgroundColor: "lightgrey",
    width: wp * 0.15,
    height: wp * 0.15,
    borderRadius: 599,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    position: "absolute",
    zIndex: 1,
    bottom: hp * 0.01,
    right: wp * 0.02,

    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },

  textContainer: {
    paddingVertical: hp * 0.04,
    paddingHorizontal: wp * 0.1,
    alignItems: "center",
  },

  mainTitleContainer: {
    height: hp * 0.1,
    justifyContent: "flex-start",
  },

  mainTitleTextStyle: {
    textAlign: "center",
    fontSize: fs * 28,
    fontWeight: "700",
    lineHeight: 30,
  },

  secondaryTitleContainer: {
    height: hp * 0.1,

    justifyContent: "center",
    alignItems: "center",
  },

  secondaryTitleTextStyle: {
    textAlign: "center",
    lineHeight: 22,
    fontSize: fs * 14,
    fontWeight: "700",
  },
});
