import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
  Text,
} from "react-native";
import { ReactNode, useCallback, useRef, useState } from "react";
import { OnboardingPageIndicator } from "../../component/OnboardingPageIndicator/OnboardingPageIndicator";
import {
  Lock,
  PieChart,
  ReceiptText,
  ScanText,
  ShieldCheck,
  Target,
  WalletMinimal,
  WifiSync,
} from "lucide-react-native";
import { color } from "../../constant/COLOR";
import { fs, hp, wp } from "../../constant/RESPONSIVE";
import Button from "../../component/Button/Button";
import OnboardCenterCard from "./OnboardCenterCard";
import { mmkv } from "../../storage/mmkv";

export interface onboardingSlidesType {
  id: number;
  mainHeading: string;
  secondaryHeading: string;
  primaryCircleIcon: ReactNode;
  secondaryCircleIcon: ReactNode;
}

const onboardingSlides: onboardingSlidesType[] = [
  {
    id: 1,
    mainHeading: "Expense Tracking,\nMade Easy",
    secondaryHeading:
      "Manage receipts and track spending instantly. Offline by design—your data syncs automatically when you're back online.",
    primaryCircleIcon: (
      <ReceiptText color={color.dark.PrimaryBlueAccent} size={fs * 100} />
    ),
    secondaryCircleIcon: (
      <WifiSync color={color.dark.SuccessSynced} size={fs * 30} />
    ),
  },
  {
    id: 2,
    mainHeading: "Effortless Capture",
    secondaryHeading:
      "Just point and shoot. Our advanced OCR extracts details from any receipt in milliseconds—no internet required.",
    primaryCircleIcon: (
      <ScanText color={color.dark.PrimaryBlueAccent} size={fs * 100} />
    ),
    secondaryCircleIcon: (
      <WalletMinimal color={color.dark.Warning} size={fs * 30} />
    ),
  },
  {
    id: 3,
    mainHeading: "Smart Insights",
    secondaryHeading:
      "Gain total control over your budget. See exactly where your money goes with automatic categorization.",
    primaryCircleIcon: (
      <PieChart color={color.dark.PrimaryBlueAccent} size={fs * 100} />
    ),
    secondaryCircleIcon: (
      <Target color={color.dark.SuccessSynced} size={fs * 30} />
    ),
  },

  {
    id: 4,
    mainHeading: "Your Data,\nYour Control",
    secondaryHeading:
      "Your financial data stays private on your device. Secured with industry-standard encryption for your peace of mind.",
    primaryCircleIcon: (
      <ShieldCheck color={color.dark.PrimaryBlueAccent} size={fs * 100} />
    ),
    secondaryCircleIcon: (
      <Lock color={color.dark.SuccessSynced} size={fs * 30} />
    ),
  },
];

interface OnboardingScreenProps {
  navigation: any;
}

export default function OnboardingScreen({
  navigation,
}: OnboardingScreenProps) {
  const isDark = useColorScheme() === "dark";

  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList>(null);
  const indexRef = useRef(0);

  const handleNext = useCallback(() => {
    if (indexRef.current < onboardingSlides.length - 1) {
      const nextIndex = indexRef.current + 1;

      listRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
    } else {
      // DONE → persist flag + navigate
      mmkv.set("hasCompletedOnboarding", true);
      navigation.replace("ProfileSetupScreen_1");
    }
  }, [navigation]);

  const handleScroll = useCallback((e: any) => {
    const offset = e.nativeEvent.contentOffset.x;
    const width = e.nativeEvent.layoutMeasurement.width || wp;

    // Use a small safety check to avoid division by zero or negative width
    if (width > 0) {
      const newIndex = Math.round(offset / width);

      if (newIndex !== indexRef.current) {
        indexRef.current = newIndex;
        setIndex(newIndex);
      }
    }
  }, []);

  const btnText =
    index === onboardingSlides.length - 1 ? "Get Started" : "Next";

  const handleSkip = useCallback(() => {
    mmkv.set("hasCompletedOnboarding", true);
    navigation.replace("ProfileSetupScreen_1");
  }, [navigation]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: isDark
          ? color.dark.PrimaryBackground
          : color.light.PrimaryBackground,
      }}
    >
      <TouchableOpacity
        style={[styles.skipBtnContainer]}
        hitSlop={{ top: 20, left: 20, right: 20, bottom: 20 }}
        onPress={handleSkip}
      >
        <Text
          style={[
            styles.skipBtnTextStyle,
            {
              color: isDark
                ? color.dark.SecondaryText
                : color.light.SecondaryText,

              textDecorationColor: isDark
                ? color.dark.TertiaryText
                : color.light.TertiaryText,
            },
          ]}
        >
          Skip
        </Text>
      </TouchableOpacity>

      <FlatList
        horizontal
        ref={listRef}
        data={onboardingSlides}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <OnboardCenterCard
            id={item.id}
            mainHeading={item.mainHeading}
            secondaryHeading={item.secondaryHeading}
            primaryCircleIcon={item.primaryCircleIcon}
            secondaryCircleIcon={item.secondaryCircleIcon}
          />
        )}
        pagingEnabled
        contentContainerStyle={styles.flatlistItemContainerStyle}
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />

      <View style={{}}>
        <View>
          <OnboardingPageIndicator
            currentIndex={index}
            total={onboardingSlides.length}
          />
        </View>

        <View style={styles.btnContainer}>
          <Button title={btnText} onPress={handleNext} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  skipBtnContainer: {
    position: "absolute",
    right: wp * 0.08,
    marginTop: hp * 0.08,
    zIndex: 1,
  },
  skipBtnTextStyle: {
    fontSize: fs * 16,
    fontWeight: "500",
    textDecorationLine: "underline",
  },

  flatlistItemContainerStyle: {},

  btnContainer: {
    paddingVertical: hp * 0.05,
    paddingHorizontal: wp * 0.04,
  },
});
