import { StyleSheet } from "react-native";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  lottieContainerSection: {
    position: "absolute",
    top: 0,
    zIndex: -999,
  },
  lottieStyle: {
    width: hp * 0.5,
    height: hp * 0.8,
    opacity: 0.6,
  },

  successBannerSection: {
    marginTop: wp * 0.05,
  },
  successBannerContainer: {
    alignSelf: "center",
  },

  successBannerCircle: {
    width: wp * 0.7,
    height: wp * 0.7,
    borderRadius: 999,
    zIndex: -999,
    justifyContent: "center",
    alignItems: "center",

    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 50,
  },

  successMainContainer: {
    width: wp * 0.45,
    height: wp * 0.45,
    backgroundColor: "red",
    borderRadius: sp * 10,

    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "-15deg" }],
  },

  successSubContainer: {
    width: wp * 0.3,
    height: wp * 0.3,
    justifyContent: "center",
    alignItems: "center",

    borderRadius: sp * 5,
    transform: [{ rotate: "15deg" }],
  },

  successBannerImageStyle: {
    width: wp * 0.2,
    height: wp * 0.2,
    borderRadius: sp * 5,
  },

  greetingSection: {
    marginTop: wp * 0.05,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    gap: 10,
  },
  mainGreetingTextContainer: {},

  mainGreetingTextStyle: {
    fontSize: fs * 30,
    fontWeight: "800",
    textAlign: "center",
  },

  subGreetingTextContainer: {
    paddingHorizontal: wp * 0.12,
  },

  subGreetingTextStyle: {
    fontSize: fs * 20,
    fontWeight: "300",
    textAlign: "center",
  },

  personalizedDetailsSection: {
    borderRadius: sp * 8,
    paddingVertical: hp * 0.02,
    gap: hp * 0.04,
    marginTop: hp * 0.02,
  },

  currencyAndGoalContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },

  currencyDetailContainer: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 10,
    width: "40%",
  },
  currencyIconContainer: {
    padding: sp * 3,
    borderRadius: 99,
    width: wp * 0.1,
    height: wp * 0.1,
    justifyContent: "center",
    alignItems: "center",
  },
  currencyValueContainer: {
    gap: wp * 0.01,
  },

  label: {
    fontSize: fs * 14,
    fontWeight: "300",
  },

  subLabel: {
    fontSize: fs * 16,
    fontWeight: "500",
  },

  enableNotificationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    paddingHorizontal: wp * 0.042,
  },

  notificationIconContainer: {
    padding: sp * 3,
    borderRadius: 99,
    width: wp * 0.1,
    height: wp * 0.1,
    justifyContent: "center",
    alignItems: "center",
  },

  radioBtnContaine: {
    justifyContent: "center",
    alignItems: "center",
  },

  btnContainer: {
    position: "absolute",
    width: "100%",
    bottom: hp * 0.03,
  },
});
