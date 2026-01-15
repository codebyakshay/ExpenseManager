import {
  Image,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
import React, { useCallback, useState } from "react";
import CustomProfileSetupScreenHeader from "./CustomProfileSetupScreenHeader";
import { ChevronLeft, Mars, Venus, VenusAndMars } from "lucide-react-native";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";
import MainScreen from "../../../component/MainScreen/MainScreen";
import Button from "../../../component/Button/Button";
import { useNavigation } from "@react-navigation/native";

type GenderOptionType = 1 | 2 | 3;

const GENDER_BTN_DATA = [
  { btnValue: 1, btnTitle: "Male", btnIcon: <Mars size={fs * 16} /> },
  { btnValue: 2, btnTitle: "Female", btnIcon: <Venus size={fs * 16} /> },
  { btnValue: 3, btnTitle: "Other", btnIcon: <VenusAndMars size={fs * 16} /> },
];

export default function Step1_Info() {
  const navigation = useNavigation<any>();
  const isDark = useColorScheme() === "dark";

  const [fullName, setFullName] = useState<string | undefined>("");
  const [pickedImage, setPickedImage] = useState();
  const [selectedGender, setSelectedGender] = useState<
    GenderOptionType | number | undefined
  >();

  const handleImagePicker = useCallback(() => {}, []);

  const handleNavigation = useCallback(() => {
    navigation.navigate("ProfileSetupScreen_2");
  }, [navigation]);

  function getLabelTextColor(isDark: boolean): string {
    if (isDark) {
      return color.dark.SecondaryText;
    }

    return color.light.SecondaryText;
  }

  function getChipBgColor(isActive: boolean, isDark: boolean): string {
    if (isActive) {
      return isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue;
    }
    return isDark ? color.dark.CardSurface : color.light.CardSurface;
  }

  return (
    <MainScreen>
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={{ width: "100%", flex: 1 }}>
          <CustomProfileSetupScreenHeader
            leftIcon={
              <TouchableOpacity
                hitSlop={{ top: 20, left: 20, right: 20, bottom: 20 }}
                style={{
                  zIndex: 1,
                }}
              >
                <ChevronLeft
                  size={fs * 46}
                  color={
                    isDark ? color.dark.PrimaryText : color.light.PrimaryText
                  }
                  strokeWidth={1}
                />
              </TouchableOpacity>
            }
            centerText={
              <View style={styles.headerTextContainer}>
                <Text
                  style={[
                    styles.headerTextStyle,
                    {
                      color: isDark
                        ? color.dark.PrimaryBlueAccent
                        : color.light.PrimaryBlueAccent,
                    },
                  ]}
                >
                  Step 1 of 4
                </Text>
              </View>
            }
          />

          <View style={styles.titleContainer}>
            <Text
              style={[
                styles.titleTextStyle,
                {
                  color: isDark
                    ? color.dark.PrimaryText
                    : color.light.PrimaryText,
                },
              ]}
            >
              Tell us about {"\n"}{" "}
              <Text
                style={{
                  color: isDark
                    ? color.dark.PrimaryBlueAccent
                    : color.light.PrimaryBlueAccent,
                }}
              >
                yourself
              </Text>
            </Text>
          </View>

          <View style={styles.subTitleContainer}>
            <Text
              style={[
                styles.subTitleTextStyle,
                {
                  color: isDark
                    ? color.dark.TertiaryText
                    : color.light.TertiaryText,
                },
              ]}
            >
              Help us personalize your financial journey and secure your assets.
            </Text>
          </View>

          <View style={styles.fieldBoxContainer}>
            <View
              style={[
                styles.fieldContainer,
                {
                  backgroundColor: isDark
                    ? color.dark.TertiaryBackground
                    : color.light.TertiaryBackground,
                },
              ]}
            >
              {/* FIELD FULL NAME */}

              <View style={styles.labelContainer}>
                <Text
                  style={[
                    styles.labelTextStyle,
                    { color: getLabelTextColor(isDark) },
                  ]}
                >
                  FULL NAME
                </Text>
              </View>

              <View style={styles.inputFieldContainer}>
                <TextInput
                  placeholder="eg. Julian Assange"
                  placeholderTextColor={
                    isDark ? color.dark.TertiaryText : color.light.TertiaryText
                  }
                  value={fullName}
                  onChangeText={(text) => setFullName(text)}
                  style={[
                    styles.inputFieldStyle,
                    {
                      backgroundColor: isDark
                        ? color.dark.SecondaryBackground
                        : color.light.SecondaryBackground,

                      color: isDark
                        ? color.dark.PrimaryText
                        : color.light.PrimaryText,
                    },
                  ]}
                />
              </View>

              {/* GENDER PICKER */}
              <View style={styles.labelContainer}>
                <Text
                  style={[
                    styles.labelTextStyle,

                    { color: getLabelTextColor(isDark) },
                  ]}
                >
                  SELECT GENDER
                </Text>
              </View>

              <View style={styles.genderChipContainer}>
                {GENDER_BTN_DATA.map((item, index) => {
                  const isActive = item.btnValue === selectedGender;

                  return (
                    <View key={item.btnValue * index}>
                      <TouchableOpacity
                        onPress={() => setSelectedGender(item?.btnValue)}
                        style={[
                          styles.chipContainer,
                          {
                            backgroundColor: getChipBgColor(isActive, isDark),
                            shadowColor: color.dark.PrimaryBlue,
                            shadowOffset: {
                              width: 0,
                              height: isActive ? 10 : 0,
                            },
                            shadowOpacity: isActive ? 0.4 : 0,
                            shadowRadius: isActive ? 9 : 0,
                            elevation: isActive ? 5 : 0,
                            gap: 3,
                          },
                        ]}
                      >
                        {React.cloneElement(
                          item.btnIcon as React.ReactElement,
                          {
                            color: isActive
                              ? "white"
                              : isDark
                              ? color.dark.SecondaryText
                              : color.light.SecondaryText,
                          },
                        )}

                        <Text
                          style={{
                            fontWeight: isActive ? "700" : "500",
                            color: isActive
                              ? "white"
                              : isDark
                              ? color.dark.PrimaryText
                              : color.light.PrimaryText,
                          }}
                        >
                          {item.btnTitle}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>

          <View style={styles.imagePickerContainer}>
            <View
              style={[
                styles.profilePictureContainerCircle,
                {
                  backgroundColor: isDark
                    ? color.dark.PrimaryBackground
                    : color.light.PrimaryBackground,
                },
              ]}
            >
              <Image
                style={styles.imageStyle}
                source={require("../../../../assets/images/space.png")}
                resizeMode="cover"
              />
              <TouchableOpacity
                hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
                style={[
                  styles.selectImagePlusIconContainer,
                  {
                    backgroundColor: isDark
                      ? color.dark.CardSurface
                      : color.light.CardSurface,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.selectImagePlusIconStyle,
                    {
                      color: isDark
                        ? color.dark.PrimaryText
                        : color.light.PrimaryText,
                    },
                  ]}
                >
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.btnContainer}>
            <Button isPrimary title="Continue" onPress={handleNavigation} />
            <Button
              isPrimary={false}
              title="i'll do it later"
              onPress={handleNavigation}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </MainScreen>
  );
}

const styles = StyleSheet.create({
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
