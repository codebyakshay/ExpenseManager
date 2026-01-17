import { StyleSheet } from "react-native";
import { color } from "../../../constant/COLOR";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  headerTextContainer: {},
  headerTextStyle: {
    fontWeight: "500",
  },

  titleContainer: {},
  titleTextStyle: {
    fontSize: fs * 50,
    fontWeight: "900",
  },

  subTitleContainer: {
    marginTop: wp * 0.03,
  },

  subTitleTextStyle: {
    fontSize: fs * 18,
    fontWeight: "400",
  },

  fieldBoxContainer: {
    paddingHorizontal: wp * 0.05,
    paddingVertical: hp * 0.03,
  },

  fieldContainer: {
    padding: sp * 7,
    borderRadius: sp * 8,
    paddingHorizontal: wp * 0.05,
  },

  labelContainer: {
    marginVertical: wp * 0.015,
  },

  inputFieldContainer: {
    paddingHorizontal: wp * 0.02,
  },

  inputFieldStyle: {
    justifyContent: "center",
    paddingVertical: hp * 0.01,
    paddingHorizontal: wp * 0.03,

    borderRadius: 8,
    fontSize: fs * 18,
    width: "100%",
  },

  labelTextStyle: {
    fontSize: fs * 14,
    fontWeight: "600",
    lineHeight: 30,
  },

  genderChipContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    // gap: 10,
  },

  chipContainer: {
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "center",
    paddingHorizontal: wp * 0.03,
    paddingVertical: hp * 0.01,
    borderRadius: sp * 3,
  },

  imagePickerContainer: {
    justifyContent: "center",
    alignItems: "center",
    // marginBottom: hp * 0.03,
  },

  profilePictureContainerCircle: {
    height: hp * 0.1,
    width: hp * 0.1,
    borderRadius: 99,
    borderWidth: 0.5,
    borderColor: "white",

    shadowColor: color.dark.PrimaryBluePressed,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },

  imageStyle: {
    height: hp * 0.099,
    width: hp * 0.099,
    borderRadius: 99,
    borderWidth: 0.5,
    borderColor: "white",
  },

  selectImagePlusIconContainer: {
    height: hp * 0.03,
    width: hp * 0.03,
    borderRadius: 99,
    borderWidth: 2.5,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",

    position: "absolute",
    bottom: 0,
    right: wp * 0.001,
  },

  selectImagePlusIconStyle: {
    fontWeight: "700",
  },

  btnContainer: {
    position: "absolute",
    width: "100%",
    bottom: hp * 0.03,
  },
});
