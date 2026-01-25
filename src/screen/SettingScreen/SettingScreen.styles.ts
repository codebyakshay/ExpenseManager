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
    width: wp * 0.13,
    height: wp * 0.13,
    borderRadius: 99,
  },
  profilePictureImageStyle: {
    width: wp * 0.13,
    height: wp * 0.13,
    borderRadius: 99,
  },

  plusIconForProfilePicture: {
    width: wp * 0.06,
    height: wp * 0.06,
    borderRadius: 99,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.4,
    right: -wp * 0.01,
    bottom: -hp * 0.01,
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
