// src/Screen/LoginScreen/LoginScreen.tsx
import { StyleSheet, useColorScheme, View, Text } from "react-native";
import { color } from "../../constant/COLOR";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import {
  FingerprintPattern,
  ScanFace,
  WalletMinimal,
} from "lucide-react-native";
import { isIos } from "../../constant/PLATEFORM";
import Button from "../../component/Button/Button";
import RippleAnimationBiomatrics from "../../component/RippleAnimationBiomatrics/RippleAnimationBiomatrics";

import { useSecureKey } from "../../hook/useSecureKey";
import { useAuth } from "../../auth/AuthContext";
import MainScreen from "../../component/MainScreen/MainScreen";
import { createCategory } from "../../storage/categoryRepo";
import { categoryData } from "../../MockData/CATEGORY";
import { CategoryDataType } from "../../types/categoryDataType";

export default function LoginScreen() {
  const isDark = useColorScheme() === "dark";
  const { unlockKey } = useSecureKey();
  const { unlockWithKey } = useAuth();

  async function handleUnlock() {
    // const key = await unlockKey();

    const key = "jdwbajdbkjawdhkuahbdkj";

    // console.log("key", key);

    if (typeof key === "string" && key.length > 0) {
      unlockWithKey(key);
    }
  }

  return (
    <MainScreen>
      <View style={styles.topContainer}>
        <View
          style={[
            styles.logoContainer,
            {
              backgroundColor: isDark
                ? color.dark.PrimaryBlueAccent
                : color.light.PrimaryBlueAccent,
            },
          ]}
        >
          <WalletMinimal
            size={34}
            strokeWidth={1.3}
            color={
              isDark
                ? color.dark.PrimaryBackground
                : color.light.PrimaryBackground
            }
          />
        </View>

        <View style={styles.descriptiveTextContainer}>
          <Text
            style={[
              styles.textStyle,
              {
                color: isDark
                  ? color.dark.PrimaryText
                  : color.light.PrimaryText,
              },
            ]}
          >
            {" "}
            Unlock Your Expense{" "}
          </Text>
        </View>
      </View>

      <View style={styles.middleContainer}>
        {isIos ? (
          <RippleAnimationBiomatrics>
            <ScanFace
              size={fs * 50}
              color={
                isDark
                  ? color.dark.PrimaryBlueAccent
                  : color.light.PrimaryBlueAccent
              }
              strokeWidth={1.8}
            />
          </RippleAnimationBiomatrics>
        ) : (
          <RippleAnimationBiomatrics>
            <FingerprintPattern
              size={fs * 50}
              color={
                isDark
                  ? color.dark.PrimaryBlueAccent
                  : color.light.PrimaryBlueAccent
              }
              strokeWidth={1.8}
            />
          </RippleAnimationBiomatrics>
        )}

        <View style={styles.btnContainer}>
          <Button title={"Unlock"} onPress={handleUnlock} />
        </View>
      </View>
      <View style={styles.bottomContainer}></View>
    </MainScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  topContainer: {
    // icon and description
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },

  logoContainer: {
    padding: sp * 6,
    borderRadius: sp * 3,

    justifyContent: "center",
    alignItems: "center",
  },
  descriptiveTextContainer: {
    marginTop: hp * 0.03,
  },

  textStyle: {
    fontSize: fs * 24,
    fontWeight: "600",
  },

  middleContainer: {
    // icon and animated biomatric logo and btn icons
    flex: 1,
    alignItems: "center",
  },

  btnContainer: {
    width: "100%",
  },

  bottomContainer: {
    // TOS
    flex: 0.5,
  },
});
