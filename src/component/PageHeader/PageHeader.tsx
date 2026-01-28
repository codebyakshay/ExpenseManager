import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React from "react";
import { Bell, BellRing, Cloud, CloudOff } from "lucide-react-native";
import { color } from "../../constant/COLOR";
import { fs, wp } from "../../constant/RESPONSIVE";
import { useAppStore } from "../../store/useAppStore";
import { useSyncStatus } from "../../hook/useSyncStatus";
import { extractFirstName } from "../../util/string";
import { useSafeImageUri } from "../../hook/useSafeImageUri";

interface PageHeaderType {
  onNotificationPress?: () => void;
  isNewNotificationAvailable?: boolean;
}

export default function PageHeader({
  onNotificationPress = () => {},
  isNewNotificationAvailable = false,
}: PageHeaderType) {
  const isDark = useColorScheme() === "dark";
  const { FullName, profilePictureSource } = useAppStore((state) => state);
  const resolvedProfilePictureUri = useSafeImageUri(
    profilePictureSource as any,
  );
  const { isSynced } = useSyncStatus();

  return (
    <View style={styles.headerContainer}>
      <View style={styles.userDetailContainer}>
        <View
          style={[
            styles.avatarContainer,
            {
              backgroundColor: isDark
                ? color.dark.SecondaryBackground
                : color.light.SecondaryBackground,
            },
          ]}
        >
          <Image
            source={
              resolvedProfilePictureUri
                ? { uri: resolvedProfilePictureUri }
                : require("../../../assets/images/space.png")
            }
            style={styles.avtarImageStyle}
          />
        </View>

        <View style={styles.userDetails}>
          <Text
            style={[
              styles.welcomeTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryText
                  : color.light.PrimaryText,
              },
            ]}
          >
            Welcome
          </Text>
          <Text
            style={[
              styles.usernameTextStyle,
              {
                color: isDark
                  ? color.dark.SecondaryText
                  : color.light.SecondaryText,
              },
            ]}
          >
            {extractFirstName(FullName)}
          </Text>
        </View>
      </View>

      <View style={styles.rightContainer}>
        <View
          style={[
            styles.iconBackgroundCircle,
            {
              backgroundColor: isDark
                ? color.dark.SecondaryBackground
                : color.light.SecondaryBackground,
            },
          ]}
        >
          {isSynced ? (
            <Cloud
              color={
                isDark ? color.dark.SuccessSynced : color.light.SuccessSynced
              }
              strokeWidth={1.5}
              size={fs * 18}
            />
          ) : (
            <CloudOff
              color={isDark ? color.dark.Error : color.light.Error}
              strokeWidth={1.5}
              size={fs * 18}
            />
          )}
        </View>

        <TouchableOpacity
          onPress={onNotificationPress}
          style={[
            styles.iconBackgroundCircle,
            {
              backgroundColor: isDark
                ? color.dark.SecondaryBackground
                : color.light.SecondaryBackground,
            },
          ]}
        >
          {isNewNotificationAvailable ? (
            <BellRing
              color={
                isDark ? color.dark.SuccessSynced : color.light.SuccessSynced
              }
              strokeWidth={1.5}
              size={fs * 18}
            />
          ) : (
            <Bell
              color={isDark ? color.dark.PrimaryText : color.light.PrimaryText}
              strokeWidth={1.5}
              size={fs * 18}
            />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  userDetailContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  avatarContainer: {
    height: wp * 0.11,
    width: wp * 0.11,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },

  avtarImageStyle: {
    height: wp * 0.11,
    width: wp * 0.11,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },

  userDetails: {
    flexDirection: "column",
  },

  welcomeTextStyle: {
    fontWeight: "200",
    fontSize: fs * 16,
  },

  usernameTextStyle: {
    fontWeight: "600",
    fontSize: fs * 18,
  },

  rightContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  iconBackgroundCircle: {
    height: wp * 0.07,
    width: wp * 0.07,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },
});
