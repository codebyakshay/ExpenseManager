import { StyleSheet } from "react-native";
import { hp, wp } from "../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  submitBtnGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: hp * 0.01,
  },
  fieldContainer: {
    gap: hp * 0.02,
  },

  amountAndVendorContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    gap: wp * 0.03,
  },
});
