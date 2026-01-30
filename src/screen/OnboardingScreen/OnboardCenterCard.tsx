import React, { memo } from "react";
import { Text, useColorScheme, View } from "react-native";
import { onboardingSlidesType } from "./OnboardingScreen";
import { styles } from "./OnboardCenterCard.styles";

interface OnboardCenterCardProps extends onboardingSlidesType {
  theme: any;
}

const OnboardCenterCard = ({
  id,
  mainHeading,
  secondaryHeading,
  primaryCircleIcon,
  secondaryCircleIcon,
  theme,
}: OnboardCenterCardProps) => {
  return (
    <View style={styles.onboardingCardContainer}>
      <View style={[styles.innerCircle, {}]}>
        {primaryCircleIcon}
        <View style={[styles.outterCircle, {}]}>{secondaryCircleIcon}</View>
      </View>

      <View style={styles.textContainer}>
        <View style={styles.mainTitleContainer}>
          <Text
            style={[
              styles.mainTitleTextStyle,
              {
                color: theme.PrimaryText,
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
                color: theme.SecondaryText,
              },
            ]}
          >
            {secondaryHeading}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default memo(OnboardCenterCard);
