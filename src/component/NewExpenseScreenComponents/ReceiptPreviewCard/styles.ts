import { StyleSheet } from "react-native";
import { hp, sp, wp } from "../../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  receiptPreviewCardContainer: {
    width: "100%",
    height: hp * 0.22,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: sp * 3,
    zIndex: -99,
    marginBottom: wp * 0.02,
  },

  receiptImageContaienr: {
    width: "100%",
    height: hp * 0.22,
    // backgroundColor: "#00000045",
    borderRadius: sp * 3,
    zIndex: -99,
  },

  receiptImageStyle: {
    borderRadius: sp * 3,
    width: "100%",
    height: "100%",
  },

  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#00000023",
    width: "100%",
    height: hp * 0.22,
    zIndex: 99,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    borderRadius: sp * 3,

    padding: hp * 0.01,
  },

  takeReceiptBtnContainer: {
    paddingHorizontal: wp * 0.03,
    paddingVertical: hp * 0.01,
    backgroundColor: "#00000060",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    borderRadius: 99,
    gap: 5,
  },
});
