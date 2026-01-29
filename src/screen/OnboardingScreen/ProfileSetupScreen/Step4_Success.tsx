import { Text, useColorScheme, View } from "react-native";
import { hp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";
import { useAppStore } from "../../../store/useAppStore";
import { extractFirstName } from "../../../util/string";
import { useCallback, useState, useRef } from "react";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { Banknote, BellRing, Target } from "lucide-react-native";
import { hexToRgbaFromPercent } from "../../../util/color";
import { useRockingAnimation } from "../../../hook/animations/useRockingAnimation";
import { useEntranceAnimation } from "../../../hook/animations/useEntranceAnimation";
import { styles } from "./Step4_Success.styles";
import { mmkv } from "../../../storage/mmkv";

import LottieView from "lottie-react-native";
import Animated from "react-native-reanimated";
import Button from "../../../component/Button/Button";
import RadioButton from "../../../component/RadioButton/RadioButton";
import MainScreen from "../../../component/MainScreen/MainScreen";
import notifee, { AuthorizationStatus } from "@notifee/react-native";

export default function Step4_Success() {
  const navigation = useNavigation<any>();

  const {
    FullName: fullName,
    isStep3Skipped,
    selectedBudget,
    currencyData,
    setIsNotificationEnabled: setIsNotificationEnabledStore,
  } = useAppStore((state) => state);

  const [isNotificationEnabled, setIsNotificationEnabled] = useState(false);
  const isDark = useColorScheme() === "dark";
  const { animatedStyle: animatedLogoStyleMain, rotation: _rotationMain } =
    useRockingAnimation({
      initialRotation: -15,
      rotationRange: [-17, -13],
      duration: 1400,
    });

  const { animatedStyle: animatedLogoStyleSub, rotation: _rotationSub } =
    useRockingAnimation({
      initialRotation: 15,
      rotationRange: [18, 12],
      duration: 1350,
    });

  const { rotation: rotationDetails } = useRockingAnimation({
    initialRotation: 0,
    rotationRange: [-0.5, 0.5],
    duration: 2000,
  });

  const { animatedStyle: btnContainerEntryStyle } = useEntranceAnimation({
    initialY: 200,
    delay: 900,
  });

  const { animatedStyle: greetingSectionEntryStyle } = useEntranceAnimation({
    initialY: -300,
    delay: 0,
  });

  const { animatedStyle: sucessBannerSectionEntryStyle } = useEntranceAnimation(
    {
      initialY: -300,
      delay: 300,
    },
  );

  const { animatedStyle: personalizedDetailsSectionEntryStyle } =
    useEntranceAnimation({
      initialY: -300,
      delay: 600,
      rotation: rotationDetails,
    });

  const handleNavigation = useCallback(() => {
    mmkv.set("hasCompletedProfileSetup", true);
    return navigation.replace("Login");
  }, [navigation]);

  const handleNotificationToggle = useCallback(async () => {
    if (!isNotificationEnabled) {
      // Request permission when user tries to enable
      const settings = await notifee.requestPermission();

      if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
        setIsNotificationEnabled(true);
        setIsNotificationEnabledStore(true);
      } else {
        // Permission denied or restricted
        setIsNotificationEnabled(false);
        setIsNotificationEnabledStore(false);
        // You could add an Alert here to tell user to enable in settings
      }
    } else {
      // Just toggle off
      setIsNotificationEnabled(false);
      setIsNotificationEnabledStore(false);
    }
  }, [isNotificationEnabled, setIsNotificationEnabledStore]);

  // Lottie Animation Control
  const lottieRef = useRef<LottieView>(null);

  useFocusEffect(
    useCallback(() => {
      // Play when screen comes into focus
      lottieRef.current?.play();

      return () => {
        // Pause when screen loses focus
        lottieRef.current?.pause();
      };
    }, []),
  );

  return (
    <MainScreen>
      <View style={{ flex: 1 }}>
        <View style={styles.lottieContainerSection}>
          <LottieView
            ref={lottieRef}
            source={require("../../../../assets/lottie/success.lottie")}
            autoPlay={false}
            loop
            style={styles.lottieStyle}
          />
        </View>

        <Animated.View
          style={[styles.successBannerSection, sucessBannerSectionEntryStyle]}
        >
          <View style={styles.successBannerContainer}>
            <View
              style={[
                styles.successBannerCircle,

                {
                  backgroundColor: "rgba(255, 247, 200, 1)",
                  shadowColor: isDark ? color.dark.Golden : color.light.Golden,
                },
              ]}
            >
              <Animated.View
                style={[
                  styles.successMainContainer,
                  animatedLogoStyleMain,
                  {
                    backgroundColor: isDark
                      ? color.dark.TertiaryBackground
                      : color.light.TertiaryBackground,
                  },
                ]}
              >
                <Animated.View
                  style={[
                    styles.successSubContainer,
                    animatedLogoStyleSub,
                    {
                      backgroundColor: isDark
                        ? color.dark.Golden
                        : color.light.Golden,
                    },
                  ]}
                >
                  <Animated.Image
                    source={require("../../../../assets/images/trophy-icon.png")}
                    style={[
                      styles.successBannerImageStyle,
                      animatedLogoStyleMain,
                    ]}
                  />
                </Animated.View>
              </Animated.View>
            </View>
          </View>
        </Animated.View>

        <Animated.View
          style={[styles.greetingSection, greetingSectionEntryStyle]}
        >
          <View style={styles.mainGreetingTextContainer}>
            <Text
              style={[
                styles.mainGreetingTextStyle,
                {
                  color: isDark
                    ? color.dark.PrimaryText
                    : color.light.PrimaryText,
                },
              ]}
            >
              All set{fullName ? `, ${extractFirstName(fullName)}` : ""}
            </Text>
          </View>
          <View style={styles.subGreetingTextContainer}>
            <Text
              style={[
                styles.subGreetingTextStyle,
                {
                  color: isDark
                    ? color.dark.SecondaryText
                    : color.light.SecondaryText,
                },
              ]}
            >
              Your personalized financial journey starts now
            </Text>
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.personalizedDetailsSection,
            {
              backgroundColor: isDark
                ? color.dark.SecondaryBackground
                : color.light.SecondaryBackground,
            },
            personalizedDetailsSectionEntryStyle,
          ]}
        >
          <View style={styles.currencyAndGoalContainer}>
            <View style={styles.currencyDetailContainer}>
              <View
                style={[
                  styles.currencyIconContainer,
                  {
                    backgroundColor: isDark
                      ? hexToRgbaFromPercent(color.dark.PrimaryBluePressed, 20)
                      : hexToRgbaFromPercent(
                          color.light.PrimaryBluePressed,
                          20,
                        ),
                  },
                ]}
              >
                <Banknote
                  color={
                    isDark
                      ? color.dark.SuccessSynced
                      : color.light.SuccessSynced
                  }
                />
              </View>

              <View style={styles.currencyValueContainer}>
                <Text
                  style={[
                    styles.label,
                    {
                      color: isDark
                        ? color.dark.TertiaryText
                        : color.light.TertiaryText,
                    },
                  ]}
                >
                  CURRENCY
                </Text>
                <Text
                  style={[
                    styles.subLabel,
                    {
                      color: isDark
                        ? color.dark.PrimaryText
                        : color.light.PrimaryText,
                    },
                  ]}
                >
                  {currencyData?.currencyShort} ({currencyData?.currencySymb})
                </Text>
              </View>
            </View>

            <View style={styles.currencyDetailContainer}>
              <>
                <View
                  style={[
                    styles.currencyIconContainer,
                    {
                      backgroundColor: isDark
                        ? hexToRgbaFromPercent(
                            color.dark.PrimaryBluePressed,
                            20,
                          )
                        : hexToRgbaFromPercent(
                            color.light.PrimaryBluePressed,
                            20,
                          ),
                    },
                  ]}
                >
                  <Target
                    color={
                      isDark
                        ? color.dark.SuccessSynced
                        : color.light.SuccessSynced
                    }
                  />
                </View>
                <View style={styles.currencyValueContainer}>
                  <Text
                    style={[
                      styles.label,
                      {
                        color: isDark
                          ? color.dark.TertiaryText
                          : color.light.TertiaryText,
                      },
                    ]}
                  >
                    MONTHLY GOAL
                  </Text>
                  <Text
                    style={[
                      styles.subLabel,
                      {
                        color: isDark
                          ? color.dark.PrimaryText
                          : color.light.PrimaryText,
                      },
                    ]}
                  >
                    {selectedBudget &&
                      `${currencyData?.currencySymb}${selectedBudget}`}
                  </Text>
                </View>
              </>
            </View>
          </View>

          <View style={styles.enableNotificationContainer}>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
            >
              <View
                style={[
                  styles.notificationIconContainer,
                  {
                    backgroundColor: isDark
                      ? hexToRgbaFromPercent(color.dark.Golden, 20)
                      : hexToRgbaFromPercent(color.light.Golden, 20),
                  },
                ]}
              >
                <BellRing
                  color={isDark ? color.dark.Warning : color.light.Warning}
                />
              </View>

              <View style={styles.currencyValueContainer}>
                <Text
                  style={[
                    styles.label,
                    {
                      color: isDark
                        ? color.dark.TertiaryText
                        : color.light.TertiaryText,
                    },
                  ]}
                >
                  SMART ALERTS
                </Text>
                <Text
                  style={[
                    styles.subLabel,
                    {
                      color: isDark
                        ? color.dark.PrimaryText
                        : color.light.PrimaryText,
                    },
                  ]}
                >
                  {isNotificationEnabled ? "Enabled" : "Not Enabled"}
                </Text>
              </View>
            </View>

            <View style={styles.radioBtnContaine}>
              <RadioButton
                isSelected={isNotificationEnabled}
                onPress={handleNotificationToggle}
              />
            </View>
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.btnContainer,
            {
              bottom: isStep3Skipped ? hp * 0.03 : hp * 0.09,
            },
            btnContainerEntryStyle,
          ]}
        >
          <Button
            isPrimary
            title="Let's get started"
            onPress={() => handleNavigation()}
          />
        </Animated.View>
      </View>
    </MainScreen>
  );
}
