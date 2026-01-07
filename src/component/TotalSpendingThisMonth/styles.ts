import { StyleSheet } from "react-native";
import { fs, hp, wp } from "../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  totalSpendingContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    marginVertical: hp * 0.03,
  },

  monthNameTextStyle: {
    fontWeight: "400",
    fontSize: fs * 16,
  },

  amountTextStyle: {
    fontWeight: "700",
    fontSize: fs * 28,
  },

  analyticsChip: {
    flexDirection: "row",
    paddingHorizontal: wp * 0.02,
    paddingVertical: hp * 0.005,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },
  analyticsChipTextStyle: {
    fontWeight: "500",
    fontSize: fs * 11,
  },
});
