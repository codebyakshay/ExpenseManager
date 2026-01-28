import { StyleSheet } from "react-native";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  sectionDayContainer: {
    paddingHorizontal: hp * 0.01,
    marginVertical: hp * 0.01,
  },
  sectionDayTextStyle: {
    fontWeight: "600",
    fontSize: fs * 14,
  },
  itemContainer: {
    width: "100%",
    height: hp * 0.08,
    borderRadius: sp * 4,
    paddingHorizontal: hp * 0.015,
    marginVertical: wp * 0.02,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconAndTransactionDetailContainer: {
    gap: sp * 3,
    flexDirection: "row",
    alignItems: "center",
  },
  categoryIconContainer: {
    width: wp * 0.1,
    height: wp * 0.1,
    borderRadius: sp * 3,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },

  TransactionDetailContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: sp * 2,
  },

  itemTextStyle: {
    fontWeight: "700",
  },

  timeAndCategoryContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: sp * 0.5,
  },

  timeTextStyle: {
    fontWeight: "500",
    fontSize: fs * 12,
  },

  TransactionAmountAndStatusContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-end",
    gap: sp * 2,
  },

  itemAmountTextStyle: {
    fontWeight: "700",
  },

  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: sp * 1,
  },

  statusTextStyle: {
    fontSize: fs * 12,
  },
});
