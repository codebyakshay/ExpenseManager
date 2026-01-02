import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React from "react";
import {
  Bell,
  BellRing,
  Cloud,
  CloudOff,
  CloudUpload,
} from "lucide-react-native";
import { color } from "../../constant/COLOR";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";

interface PageHeaderType {
  username?: string;
  isCloudSync?: boolean;
  onNotificationPress?: () => void;
  isNewNotificationAvailable?: boolean;
}

export default function PageHeader({
  username = "Akshay kumar sinha",
  isCloudSync = false,
  onNotificationPress = () => {},
  isNewNotificationAvailable = false,
}: PageHeaderType) {
  const isDark = useColorScheme() === "dark";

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
        ></View>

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
            Welcome,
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
            {username}
          </Text>
        </View>
      </View>

      <View style={styles.rightContainer}>
        {false && (
          <CloudUpload
            color={isDark ? color.dark.Warning : color.light.Warning}
            strokeWidth={1.5}
            size={fs * 18}
          />
        )}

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
          {isCloudSync ? (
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
    height: wp * 0.1,
    width: wp * 0.1,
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
