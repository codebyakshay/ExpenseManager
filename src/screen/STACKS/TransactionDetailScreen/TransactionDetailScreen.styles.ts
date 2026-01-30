import { StyleSheet } from "react-native";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingVertical: hp * 0.06,
  },
  imageContainer: {
    height: hp * 0.2,
    width: "100%",
    borderRadius: sp * 3,
    zIndex: -1,
  },
  megnifingContainer: {
    position: "absolute",
    bottom: hp * 0.03,
    right: wp * 0.03,
    padding: sp * 3,
    borderRadius: 99,
  },

  bottomSheet: {
    width: "100%",
    borderTopLeftRadius: sp * 3,
    borderTopRightRadius: sp * 3,
    zIndex: 1,
    position: "absolute",
    bottom: 0,

    shadowColor: "#00000065",
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 1,
    shadowRadius: 10,

    borderWidth: 2,
  },

  bottomSheetDash: {
    width: "20%",
    height: 5,
    borderRadius: 99,
    alignSelf: "center",
    backgroundColor: "red",
    marginVertical: hp * 0.01,
  },

  topContainer: {
    justifyContent: "center",
    alignItems: "center",
  },

  categoryContainer: {
    height: wp * 0.16,
    width: wp * 0.16,
    borderRadius: 99,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    borderWidth: 0.7,
  },

  vendorNameContainer: {
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },

  vendorNameTextStyle: {
    fontSize: fs * 18,
    fontWeight: "500",
  },

  totalAmountContainer: {
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },

  totalAmountTextStyle: {
    fontSize: fs * 28,
    fontWeight: "800",
  },

  dateAndTimeContainer: {
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  dateAndTimeStringStyle: {
    fontSize: fs * 16,
    fontWeight: "300",
  },
  dot: {
    width: hp * 0.005,
    height: hp * 0.005,
    backgroundColor: "grey",
    borderRadius: 99,
  },
  bottomSheetDivider: {
    width: "99%",
    height: 1.5,
    borderRadius: 99,
    marginVertical: hp * 0.025,
    alignSelf: "center",
  },

  bottomContainer: {
    flex: 1,
    width: "100%",
    backgroundColor: "red",
    paddingHorizontal: wp * 0.02,
  },

  bottomBtnContainer: {},
});

export const HeaderStyles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 1,
    width: "100%",
    alignSelf: "center",
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  leftIconContainer: {
    padding: sp * 1,
    borderRadius: 99,
    justifyContent: "center",
    alignItems: "center",
    height: hp * 0.045,
    width: hp * 0.045,
  },
  headerTextStyle: {
    fontWeight: "500",
    fontSize: fs * 20,
  },

  rightSection: {},

  editBtnContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: wp * 0.03,
    paddingVertical: hp * 0.007,
    backgroundColor: "red",
    borderRadius: 99,
    flexDirection: "row",
    gap: 5,
  },
  editBtnTextStyle: {
    fontSize: fs * 18,
    fontWeight: "400",
  },
});
