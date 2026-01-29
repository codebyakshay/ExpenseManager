import {
  Image,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { memo } from "react";
import { Bell, BellRing, Cloud, CloudOff } from "lucide-react-native";
import { color } from "../../constant/COLOR";
import { fs } from "../../constant/RESPONSIVE";
import { useAppStore } from "../../store/useAppStore";
import { useSyncStatus } from "../../hook/useSyncStatus";
import { extractFirstName } from "../../util/string";
import { useSafeImageUri } from "../../hook/useSafeImageUri";
import { styles } from "./PageHeader.styles";

interface PageHeaderType {
  onNotificationPress?: () => void;
  isNewNotificationAvailable?: boolean;
}

function PageHeader({
  onNotificationPress = () => {},
  isNewNotificationAvailable = false,
}: PageHeaderType) {
  const isDark = useColorScheme() === "dark";

  const theme = isDark ? color.dark : color.light;
  const FullName = useAppStore((state) => state.FullName);
  const profilePictureSource = useAppStore(
    (state) => state.profilePictureSource,
  );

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
              backgroundColor: theme.SecondaryBackground,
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
                color: theme.PrimaryText,
              },
            ]}
          >
            Welcome
          </Text>
          <Text
            style={[
              styles.usernameTextStyle,
              {
                color: theme.SecondaryText,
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
              backgroundColor: theme.SecondaryBackground,
            },
          ]}
        >
          {isSynced ? (
            <Cloud
              color={theme.SuccessSynced}
              strokeWidth={1.5}
              size={fs * 18}
            />
          ) : (
            <CloudOff color={theme.Error} strokeWidth={1.5} size={fs * 18} />
          )}
        </View>

        <TouchableOpacity
          onPress={onNotificationPress}
          style={[
            styles.iconBackgroundCircle,
            {
              backgroundColor: theme.SecondaryBackground,
            },
          ]}
        >
          {isNewNotificationAvailable ? (
            <BellRing
              color={theme.SuccessSynced}
              strokeWidth={1.5}
              size={fs * 18}
            />
          ) : (
            <Bell color={theme.PrimaryText} strokeWidth={1.5} size={fs * 18} />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default memo(PageHeader);
