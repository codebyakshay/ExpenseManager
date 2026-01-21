// src/Screen/LoginScreen/LoginScreen.tsx
import { useColorScheme, View, Text } from "react-native";
import { color } from "../../constant/COLOR";
import { fs } from "../../constant/RESPONSIVE";
import {
  FingerprintPattern,
  ScanFace,
  WalletMinimal,
} from "lucide-react-native";
import { isIos } from "../../constant/PLATEFORM";
import { styles } from "./styles";
import { useSecureKey } from "../../hook/useSecureKey";
import { useAuth } from "../../auth/AuthContext";
import { mmkv } from "../../storage/mmkv";
import { useDeviceRegistration } from "../../hook/useDeviceRegistration";
import { seedCategoriesToBackend } from "../../storage/categoryRepo";

import MainScreen from "../../component/MainScreen/MainScreen";
import RippleAnimationBiomatrics from "../../component/RippleAnimationBiomatrics/RippleAnimationBiomatrics";
import Button from "../../component/Button/Button";

export default function LoginScreen() {
  const isDark = useColorScheme() === "dark";

  const { unlockKey } = useSecureKey();
  const { unlockWithKey } = useAuth();
  const { register } = useDeviceRegistration();

  async function handleUnlock() {
    const key = await unlockKey();
    if (!key) return;

    if (!mmkv.getBoolean("device_registered")) {
      try {
        await register(key);
        mmkv.set("device_registered", true);
        await seedCategoriesToBackend();
      } catch (e) {
        console.warn("Device registration failed", e);
      }
    } else {
      // Even if already registered, check if categories need syncing
      await seedCategoriesToBackend();
    }

    unlockWithKey(key);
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
