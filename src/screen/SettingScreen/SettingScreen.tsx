import {
  Image,
  ScrollView,
  Text,
  useColorScheme,
  View,
  RefreshControl,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useCallback, useMemo } from "react";
import { useNavigation } from "@react-navigation/native";
import {
  ChevronRight,
  Cloudy,
  Wifi,
  RotateCw,
  ScanText,
  BadgeCent,
  Download,
  ExternalLink,
  Shredder,
} from "lucide-react-native";
import { fs, hp, wp } from "../../constant/RESPONSIVE";
import { useAppStore } from "../../store/useAppStore";
import { color } from "../../constant/COLOR";
import { useSyncStatus } from "../../hook/useSyncStatus";
import { useStorageStatus } from "../../hook/useStorageStatus";
import { styles } from "./SettingScreen.styles";
import { useSafeImageUri } from "../../hook/useSafeImageUri";

import MainScreen from "../../component/MainScreen/MainScreen";
import CustomSwitch from "../../component/CustomSwitch/CustomSwitch";
import { formatRelativeTime } from "../../util/date";
import StorageInfoCard from "../../component/StorageInfoCard/StorageInfoCard";
import SettingSection from "../../component/SettingsComponents/SettingSection";
import SettingItem from "../../component/SettingsComponents/SettingItem";
import { useBackgroundTransactionSync } from "../../hook/useBackgroundTransactionSync";

export default function SettingScreen() {
  const navigation = useNavigation();
  const isDark = useColorScheme() == "dark";
  const { wifiOnlySync, setWifiOnlySync, autoScan, setAutoScan } = useAppStore(
    (state) => state,
  );
  const {
    profilePictureSource: profilepicture,
    currencyData,
    lastSyncTimestamp,
  } = useAppStore((state) => state);
  const resolvedProfilePictureUri = useSafeImageUri(profilepicture as any);
  const { isSynced, pendingCount } = useSyncStatus();
  const { forceSync, isSyncing: isCloudSyncing } =
    useBackgroundTransactionSync();
  const {
    isLoading: isLoadingStorageCard,
    totalStorage,
    remainingStorage,
    storageItems,
    refresh,
    error,
    isOffline,
  } = useStorageStatus();

  const getCurrencyText = () => {
    return currencyData
      ? `${currencyData.currencyShort} (${currencyData.currencySymb})`
      : "USD ($)";
  };

  const renderChevron = (type: "default" | "warning" | "error" = "default") => {
    let chevColor = isDark ? color.dark.IconPrimary : color.light.IconPrimary;
    if (type === "warning")
      chevColor = isDark ? color.dark.Warning : color.light.Warning;
    if (type === "error")
      chevColor = isDark ? color.dark.Error : color.light.Error;
    return <ChevronRight size={fs * 18} color={chevColor} strokeWidth={1.5} />;
  };

  const syncStatusText = useMemo(() => {
    if (!lastSyncTimestamp) return "Never";
    const diffInSeconds = Math.floor((Date.now() - lastSyncTimestamp) / 1000);
    if (isSynced && diffInSeconds >= 60) return "Synced";
    return formatRelativeTime(lastSyncTimestamp);
  }, [lastSyncTimestamp, isSynced]);

  const handleForceCloudSync = useCallback(() => {
    if (isCloudSyncing) return;
    if (pendingCount > 0) {
      forceSync();
    } else {
      Alert.alert("Cloud Sync", "Your data is already up to date!");
    }
  }, [isCloudSyncing, pendingCount, forceSync]);

  const handleProfileScreenNavigations = useCallback(() => {
    navigation.navigate("Profile" as never);
  }, [navigation]);

  const handleExportDataScreenNavigation = useCallback(() => {
    navigation.navigate("ExportData" as never);
  }, []);

  useCallback(() => {
    refresh();
  }, [refresh]);

  return (
    <MainScreen>
      <View style={styles.screenTitleContainer}>
        <View>
          <Text
            style={[
              styles.screenTitleTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryText
                  : color.light.PrimaryText,
              },
            ]}
          >
            Settings
          </Text>
        </View>

        <View style={styles.profilePictureContainer}>
          <TouchableOpacity
            activeOpacity={0.5}
            onPress={handleProfileScreenNavigations}
          >
            <Image
              source={
                resolvedProfilePictureUri
                  ? { uri: resolvedProfilePictureUri }
                  : require("../../../assets/images/space.png")
              }
              style={[styles.profilePictureImageStyle]}
            />

            <View
              style={[
                styles.plusIconForProfilePicture,
                {
                  backgroundColor: isDark
                    ? color.dark.TertiaryBackground
                    : color.light.TertiaryBackground,
                },
              ]}
            >
              <Text
                style={{
                  textAlign: "center",
                  fontSize: fs * 14,
                  fontWeight: "500",
                  color: isDark
                    ? color.dark.PrimaryText
                    : color.light.PrimaryText,
                }}
              >
                +
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: hp * 0.01 }}
        refreshControl={
          <RefreshControl
            refreshing={isLoadingStorageCard}
            onRefresh={refresh}
            tintColor={isDark ? "white" : "black"}
          />
        }
      >
        {/* Storage Section */}
        <Text
          style={{
            color: isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue,
            marginBottom: wp * 0.025,
          }}
        >
          Storage
        </Text>
        <StorageInfoCard
          totalStorage={totalStorage}
          remainingStorage={remainingStorage}
          storageData={storageItems}
          isOffline={isOffline}
          error={error}
          isLoading={isLoadingStorageCard}
        />

        {/* Sync & Cloud Section */}

        <SettingSection settingSectionTitle="SYNC & CLOUD">
          <SettingItem
            label="Sync status"
            leftIcon={
              <Cloudy
                size={fs * 18}
                color={
                  isDark ? color.dark.IconPrimary : color.light.IconPrimary
                }
                strokeWidth={1.5}
              />
            }
            rightComponent={
              <View style={styles.rightComponentContainer}>
                <Text
                  style={{
                    color: isDark
                      ? color.dark.SecondaryText
                      : color.light.SecondaryText,
                  }}
                >
                  {syncStatusText}
                </Text>
                <View
                  style={{
                    width: wp * 0.02,
                    height: wp * 0.02,
                    borderRadius: 99,
                    backgroundColor: isSynced
                      ? isDark
                        ? color.dark.SuccessSynced
                        : color.light.SuccessSynced
                      : isDark
                      ? color.dark.Error
                      : color.light.Error,
                  }}
                />
              </View>
            }
          />

          <SettingItem
            label="Sync over Wi-Fi only"
            leftIcon={
              <Wifi
                size={fs * 18}
                color={
                  isDark ? color.dark.IconPrimary : color.light.IconPrimary
                }
                strokeWidth={1.5}
              />
            }
            rightComponent={
              <CustomSwitch
                value={wifiOnlySync}
                onValueChange={setWifiOnlySync}
                activeColor={
                  isDark ? color.dark.IconPrimary : color.light.IconPrimary
                }
              />
            }
          />

          <SettingItem
            isDisabled={isCloudSyncing}
            onPress={handleForceCloudSync}
            label="Force Cloud Sync"
            leftIcon={
              <RotateCw
                size={fs * 18}
                color={
                  isDark ? color.dark.IconPrimary : color.light.IconPrimary
                }
                strokeWidth={1.5}
              />
            }
            rightComponent={
              isCloudSyncing ? (
                <>
                  <ActivityIndicator
                    style={{ width: wp * 0.03, height: wp * 0.03 }}
                    size={"small"}
                    color={
                      isDark ? color.dark.IconPrimary : color.light.IconPrimary
                    }
                  />
                </>
              ) : (
                renderChevron()
              )
            }
          />
        </SettingSection>

        {/* Intelligence Section */}
        <SettingSection settingSectionTitle="INTELLIGENCE" type="success">
          <SettingItem
            label="Auto-scan Receipt"
            type="success"
            leftIcon={
              <ScanText
                size={fs * 18}
                color={
                  isDark ? color.dark.SuccessSynced : color.light.SuccessSynced
                }
                strokeWidth={1.5}
              />
            }
            rightComponent={
              <CustomSwitch
                value={autoScan}
                onValueChange={setAutoScan}
                activeColor={
                  isDark ? color.dark.SuccessSynced : color.light.SuccessSynced
                }
              />
            }
          />

          <SettingItem
            label="Default Currency"
            type="success"
            leftIcon={
              <BadgeCent
                size={fs * 18}
                color={
                  isDark ? color.dark.SuccessSynced : color.light.SuccessSynced
                }
                strokeWidth={1.5}
              />
            }
            rightComponent={
              <View
                style={styles.renderRightComponentForDefaultCurrencyContainer}
              >
                <Text
                  style={{
                    color: isDark
                      ? color.dark.SecondaryText
                      : color.light.SecondaryText,
                  }}
                >
                  {getCurrencyText()}
                </Text>
                {/* {renderChevron()} */}
              </View>
            }
          />
        </SettingSection>

        <SettingSection settingSectionTitle="DATA MANAGEMENT" type="warning">
          <SettingItem
            onPress={handleExportDataScreenNavigation}
            label="Export Data"
            type="warning"
            leftIcon={
              <Download
                size={fs * 18}
                color={isDark ? color.dark.Warning : color.light.Warning}
                strokeWidth={1.5}
              />
            }
            rightComponent={
              <View style={styles.renderRightComponentForExportDataContainer}>
                <Text
                  style={{
                    color: isDark
                      ? color.dark.SecondaryText
                      : color.light.SecondaryText,
                  }}
                >
                  CSV, PDF
                </Text>
                {renderChevron("warning")}
              </View>
            }
          />

          <SettingItem
            label="Share to Accountant"
            type="warning"
            leftIcon={
              <ExternalLink
                size={fs * 18}
                color={isDark ? color.dark.Warning : color.light.Warning}
                strokeWidth={1.5}
              />
            }
            rightComponent={renderChevron("warning")}
          />
        </SettingSection>

        {/* Reset & Erase Section */}
        <SettingSection settingSectionTitle="RESET & ERASE" type="error">
          <SettingItem
            label="Wipe All Data"
            type="error"
            leftIcon={
              <Shredder
                size={fs * 18}
                color={isDark ? color.dark.Error : color.light.Error}
                strokeWidth={1.5}
              />
            }
            rightComponent={renderChevron("error")}
          />
        </SettingSection>
      </ScrollView>
    </MainScreen>
  );
}
