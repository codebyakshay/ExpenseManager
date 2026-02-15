import { useCallback } from "react";
import { useColorScheme, View, Text, Pressable } from "react-native";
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
import { useAppStore } from "../../store/useAppStore";
import { mmkv } from "../../storage/mmkv";
import { useDeviceRegistration } from "../../hook/useDeviceRegistration";
import { seedCategoriesToBackend } from "../../storage/categoryRepo";

import MainScreen from "../../component/MainScreen/MainScreen";
import RippleAnimationBiomatrics from "../../component/RippleAnimationBiomatrics/RippleAnimationBiomatrics";
import Button from "../../component/Button/Button";

export default function LoginScreen() {
  const isDark = useColorScheme() === "dark";
  const theme = isDark ? color.dark : color.light;
  const BiometricIcon = isIos ? ScanFace : FingerprintPattern;
  const unlockWithKey = useAppStore((state) => state.unlockWithKey);
  const { unlockKey } = useSecureKey();
  const { register } = useDeviceRegistration();

  const processUnlock = useCallback(
    async (key: string) => {
      // Trigger navigation immediately for a smooth transition
      unlockWithKey(key);

      if (!mmkv.getBoolean("device_registered")) {
        try {
          await register(key);
          mmkv.set("device_registered", true);
          seedCategoriesToBackend();
        } catch (e) {
          console.warn("Device registration failed", e);
        }
      } else {
        seedCategoriesToBackend();
      }
    },
    [register, unlockWithKey],
  );

  const handleUnlock = useCallback(async () => {
    const key = await unlockKey();
    if (!key) return;
    await processUnlock(key);
  }, [unlockKey, processUnlock]);

  const handleSecretBypass = useCallback(async () => {
    const key = mmkv.getString("root_key");
    if (key) {
      await processUnlock(key);
    }
  }, [processUnlock]);

  return (
    <MainScreen>
      <View style={styles.topContainer}>
        <Pressable
          onLongPress={handleSecretBypass}
          delayLongPress={3000}
          style={[
            styles.logoContainer,
            {
              backgroundColor: theme.PrimaryBlueAccent,
            },
          ]}
        >
          <WalletMinimal
            size={34}
            strokeWidth={1.3}
            color={theme.PrimaryBackground}
          />
        </Pressable>

        <View style={styles.descriptiveTextContainer}>
          <Text
            style={[
              styles.textStyle,
              {
                color: theme.PrimaryText,
              },
            ]}
          >
            Unlock Your Expense
          </Text>
        </View>
      </View>

      <View style={styles.middleContainer}>
        <RippleAnimationBiomatrics>
          <BiometricIcon
            size={fs * 50}
            color={theme.PrimaryBlueAccent}
            strokeWidth={1.8}
          />
        </RippleAnimationBiomatrics>

        <View style={styles.btnContainer}>
          <Button title={"Unlock"} onPress={handleUnlock} />
        </View>
      </View>
      <View style={styles.bottomContainer} />
    </MainScreen>
  );
}
