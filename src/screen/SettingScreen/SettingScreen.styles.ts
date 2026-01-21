import { StyleSheet } from "react-native";
import { fs, hp, wp } from "../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  screenTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: hp * 0.01,
  },

  screenTitleTextStyle: {
    fontWeight: "600",
    fontSize: fs * 28,
  },

  profilePictureContainer: {
    width: wp * 0.1,
    height: wp * 0.1,
    borderRadius: 99,
  },
  profilePictureImageStyle: {
    width: wp * 0.12,
    height: wp * 0.12,
    borderRadius: 99,
  },

  plusIconForProfilePicture: {
    width: wp * 0.05,
    height: wp * 0.05,
    borderRadius: 99,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.4,
  },

  storageSection: {},
  storageLabelContainer: {},
  storageLabelTextStyle: {},
  storageInfoCardContainer: {},

  synceAndCloudSection: {},

  rightComponentContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  timeLastSavedContainer: {},

  renderRightComponentForDefaultCurrencyContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  renderRightComponentForExportDataContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
});
