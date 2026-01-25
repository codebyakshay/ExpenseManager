import {
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
import { useImagePicker } from "../../../hook/useImagePicker";
import { useSafeImageUri } from "../../../hook/useSafeImageUri";
import { useCallback } from "react";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";
import { Camera } from "lucide-react-native";
import { useAppStore } from "../../../store/useAppStore";
import { color } from "../../../constant/COLOR";
import { useNavigation } from "@react-navigation/native";
import MainScreen from "../../../component/MainScreen/MainScreen";
import GenderPickerForProfileScreen from "../../../component/GenderPickerForProfileScreen/GenderPickerForProfileScreen";
import Button from "../../../component/Button/Button";
import Divider from "../../../component/Divider/Divider";

export default function ProfileScreen() {
  const navigation = useNavigation();

  const isDark = useColorScheme() === "dark";
  const { selectImage } = useImagePicker();

  const {
    profilePictureSource,
    setProfilePictureSource,
    FullName,
    setFullName,
  } = useAppStore((state) => state);
  const resolvedProfilePictureUri = useSafeImageUri(
    profilePictureSource as any,
  );

  const handleImagePicker = useCallback(async () => {
    const uri = await selectImage();
    if (uri) {
      setProfilePictureSource(uri as any);
    }
  }, [selectImage, setProfilePictureSource]);

  const handleSaveAndGoBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, []);

  return (
    <MainScreen>
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={{ flex: 1 }}>
          {/* <--- IMAGE PICKER ---> */}

          <View
            style={[
              styles.imagePickerContainer,
              {
                shadowColor: isDark
                  ? color.dark.PrimaryBlueAccent
                  : color.light.PrimaryBlueAccent,
              },
            ]}
          >
            <Image
              source={
                resolvedProfilePictureUri
                  ? { uri: resolvedProfilePictureUri }
                  : require("../../../../assets/images/space.png")
              }
              style={{ width: "100%", height: "100%", borderRadius: 99 }}
            />
            <TouchableOpacity
              onPress={handleImagePicker}
              style={[
                styles.cameraIconContainer,
                {
                  backgroundColor: isDark
                    ? color.dark.CardSurface
                    : color.light.CardSurface,
                },
              ]}
            >
              <Camera
                size={fs * 16}
                color={
                  isDark ? color.dark.IconPrimary : color.light.IconPrimary
                }
                strokeWidth={3}
              />
            </TouchableOpacity>
          </View>

          {/* <--- FIELD BOX CONTAINER ---> */}
          <View
            style={[
              styles.fieldBoxContainer,
              {
                backgroundColor: isDark
                  ? color.dark.TertiaryBackground
                  : color.light.TertiaryBackground,

                shadowColor: isDark
                  ? color.dark.PrimaryBlueAccent
                  : color.light.PrimaryBlueAccent,
              },
            ]}
          >
            <View style={styles.fieldBoxLabelContainer}>
              <Text
                style={[
                  styles.fieldBoxLabelTextStyle,
                  {
                    color: isDark
                      ? color.dark.SecondaryText
                      : color.light.SecondaryText,
                  },
                ]}
              >
                PERSONAL INFORMATION
              </Text>
            </View>

            <View style={styles.fieldArea}>
              <Text
                style={[
                  styles.fieldLabelTextStyle,
                  {
                    color: isDark
                      ? color.dark.TertiaryText
                      : color.light.TertiaryText,
                  },
                ]}
              >
                Full Name
              </Text>
            </View>

            <View style={styles.fullnameInputFieldContainer}>
              <TextInput
                value={FullName || ""}
                onChangeText={(text) => setFullName(text)}
                maxLength={100}
                keyboardType="default"
                style={[
                  styles.fullnameInputFieldStyle,
                  {
                    backgroundColor: isDark
                      ? color.dark.CardSurface
                      : color.light.CardSurface,

                    color: isDark
                      ? color.dark.PrimaryText
                      : color.light.PrimaryText,
                  },
                ]}
              />
            </View>

            <View style={styles.fieldArea}>
              <Text
                style={[
                  styles.fieldLabelTextStyle,
                  {
                    color: isDark
                      ? color.dark.TertiaryText
                      : color.light.TertiaryText,

                    marginTop: hp * 0.01,
                  },
                ]}
              >
                Gender
              </Text>
            </View>

            <View style={styles.genderPickerContainer}>
              <GenderPickerForProfileScreen />
            </View>

            {/* <Divider /> */}
          </View>

          <View style={styles.saveBtnContainer}>
            <Button title="Save and Go back" onPress={handleSaveAndGoBack} />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </MainScreen>
  );
}

const styles = StyleSheet.create({
  imagePickerContainer: {
    width: wp * 0.3,
    height: wp * 0.3,

    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",

    borderRadius: 199,
    borderWidth: 1.5,

    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 50,
  },

  cameraIconContainer: {
    width: wp * 0.09,
    height: wp * 0.09,
    borderRadius: 99,
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",

    position: "absolute",
    right: 0,
    bottom: 0,
  },

  editProfileBtnContainer: {
    marginTop: hp * 0.02,
  },

  fieldBoxContainer: {
    marginTop: hp * 0.02,
    padding: wp * 0.04,
    borderRadius: sp * 4,

    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },

  fieldBoxLabelContainer: {
    marginBottom: hp * 0.02,
  },
  fieldBoxLabelTextStyle: {
    fontSize: fs * 14,
    fontWeight: "600",
  },

  fieldArea: {},

  fieldLabelTextStyle: {
    fontSize: fs * 12,
    fontWeight: "400",
  },

  fullnameInputFieldContainer: {
    marginTop: hp * 0.01,
  },
  fullnameInputFieldStyle: {
    width: "100%",
    borderRadius: sp * 2,
    height: hp * 0.05,
    fontSize: fs * 24,
    paddingHorizontal: wp * 0.03,
  },

  genderPickerContainer: {
    marginTop: hp * 0.01,
    paddingHorizontal: wp * 0.05,
  },

  saveBtnContainer: {
    flex: 1,
    justifyContent: "flex-end",
    marginTop: hp * 0.02,
    marginBottom: hp * 0.05,
  },
});
