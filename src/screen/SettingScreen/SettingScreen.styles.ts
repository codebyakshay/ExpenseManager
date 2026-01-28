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
    height: wp * 0.11,
    width: wp * 0.11,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },
  profilePictureImageStyle: {
    height: wp * 0.11,
    width: wp * 0.11,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },

  plusIconForProfilePicture: {
    width: wp * 0.04,
    height: wp * 0.04,
    borderRadius: 99,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.4,
    right: 0,
    bottom: 0,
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
