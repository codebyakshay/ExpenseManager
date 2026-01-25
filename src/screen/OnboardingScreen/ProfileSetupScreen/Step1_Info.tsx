import {
  Image,
  Keyboard,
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
import { color } from "../../../constant/COLOR";
import { useNavigation } from "@react-navigation/native";
import { useAppStore } from "../../../store/useAppStore";
import { styles } from "./Step1_Info.styles";
import MainScreen from "../../../component/MainScreen/MainScreen";
import Button from "../../../component/Button/Button";
import { fs } from "../../../constant/RESPONSIVE";
import { useImagePicker } from "../../../hook/useImagePicker";
import { useSafeImageUri } from "../../../hook/useSafeImageUri";

export type GenderOptionType = 1 | 2 | 3;
const validRegEx = /^[^\\\/&]*$/;

const GENDER_BTN_DATA = [
  { btnValue: 1, btnTitle: "Male", btnIcon: <Mars size={fs * 16} /> },
  { btnValue: 2, btnTitle: "Female", btnIcon: <Venus size={fs * 16} /> },
  { btnValue: 3, btnTitle: "Other", btnIcon: <VenusAndMars size={fs * 16} /> },
];

export default function Step1_Info() {
  const navigation = useNavigation<any>();
  const isDark = useColorScheme() === "dark";
  const [fullName, setFullName] = useState<string | undefined>("");
  const [selectedGender, setSelectedGender] = useState<
    GenderOptionType | number | undefined
  >();

  const { selectedImage, selectImage } = useImagePicker();
  const resolvedImageUri = useSafeImageUri(selectedImage);
  const {
    setFullName: setFullNameStore,
    setSelectedGender: setSelectedGenderStore,
    setProfilePictureSource: setProfilePictureSourceStore,
    setIsStep1Skipped: setIsStep1Skiped,
  } = useAppStore((state) => state);

  const handleImagePicker = useCallback(async () => {
    const uri = await selectImage();
    if (uri) {
      setProfilePictureSourceStore(uri);
    }
  }, [selectImage, setProfilePictureSourceStore]);

  const handleNavigation = useCallback(
    (isSkip: boolean = false) => {
      if (!isSkip) {
        setIsStep1Skiped(false);
        if (!fullName || !validRegEx.test(fullName)) {
          // You might want to add a toast or alert here
          return;
        }
        if (!selectedGender) {
          return;
        }
        // pickedImage is optional for now based on logic, but checking if it's there
        // if (!pickedImage) return;

        // Save to store
        setFullNameStore(fullName);
        setSelectedGenderStore(selectedGender as GenderOptionType);
        setProfilePictureSourceStore(selectedImage || null);
      }

      if (isSkip) {
        setIsStep1Skiped(true);
        return navigation.navigate("ProfileSetupScreen_2");
      }

      navigation.navigate("ProfileSetupScreen_2");
    },
    [
      fullName,
      selectedGender,
      selectedImage,
      navigation,
      setFullNameStore,
      setSelectedGenderStore,
      setProfilePictureSourceStore,
      setIsStep1Skiped,
    ],
  );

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
                  Step 1 of 3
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
                source={
                  resolvedImageUri
                    ? { uri: resolvedImageUri }
                    : require("../../../../assets/images/space.png")
                }
                resizeMode="cover"
              />
              <TouchableOpacity
                onPress={handleImagePicker}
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
            <Button
              isPrimary
              title="Continue"
              onPress={() => handleNavigation(false)}
            />
            <Button
              isPrimary={false}
              title="i'll do it later"
              onPress={() => handleNavigation(true)}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </MainScreen>
  );
}
