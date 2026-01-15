import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React, { useCallback } from "react";
import MainScreen from "../../../component/MainScreen/MainScreen";
import CustomProfileSetupScreenHeader from "./CustomProfileSetupScreenHeader";
import { ChevronLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { color } from "../../../constant/COLOR";
import { fs, wp } from "../../../constant/RESPONSIVE";

export default function Step3_Budget() {
  const navigation = useNavigation<any>();

  const isDark = useColorScheme() === "dark";

  const handleNavigation = useCallback(() => {
    navigation.navigate("ProfileSetupScreen_4");
  }, [navigation]);

  function getLabelTextColor(isDark: boolean): string {
    if (isDark) {
      return color.dark.SecondaryText;
    }

    return color.light.SecondaryText;
  }

  return (
    <MainScreen>
      <View style={{ width: "100%", flex: 1 }}>
        <CustomProfileSetupScreenHeader
          leftIcon={
            <TouchableOpacity
              hitSlop={{ top: 20, left: 20, right: 20, bottom: 20 }}
              style={{
                zIndex: 1,
              }}
            >
              <ChevronLeft
                size={fs * 46}
                color={
                  isDark ? color.dark.PrimaryText : color.light.PrimaryText
                }
                strokeWidth={1}
              />
            </TouchableOpacity>
          }
          centerText={
            <View style={styles.headerTextContainer}>
              <Text
                style={[
                  styles.headerTextStyle,
                  {
                    color: isDark
                      ? color.dark.PrimaryBlueAccent
                      : color.light.PrimaryBlueAccent,
                  },
                ]}
              >
                Step 3 of 4
              </Text>
            </View>
          }
        />

        <View style={styles.titleContainer}>
          <Text
            style={[
              styles.titleTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryText
                  : color.light.PrimaryText,
              },
            ]}
          >
            Set your{"\n"}
            <Text
              style={{
                color: isDark
                  ? color.dark.PrimaryBlueAccent
                  : color.light.PrimaryBlueAccent,
              }}
            >
              monthly limit
            </Text>
          </Text>
        </View>

        <View style={styles.subTitleContainer}>
          <Text
            style={[
              styles.subTitleTextStyle,
              {
                color: isDark
                  ? color.dark.TertiaryText
                  : color.light.TertiaryText,
              },
            ]}
          >
            Setting a goal helps you stay on track{"\n"}and save more
            efficiently
          </Text>
        </View>
      </View>
    </MainScreen>
  );
}

const styles = StyleSheet.create({
  headerTextContainer: {},
  headerTextStyle: {
    fontWeight: "500",
  },

  titleContainer: {},
  titleTextStyle: {
    fontSize: fs * 50,
    fontWeight: "900",
  },

  subTitleContainer: {
    marginTop: wp * 0.03,
  },

  subTitleTextStyle: {
    fontSize: fs * 18,
    fontWeight: "400",
  },
});
