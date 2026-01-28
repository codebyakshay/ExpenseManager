import {
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import { color } from "../../../constant/COLOR";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";
import { Store, WandSparkles } from "lucide-react-native";
import { DataSourceType } from "../../../screen/AddExpenseScreen/AddExpenseScreen";

interface VendorInputType {
  label: string;
  placeholder: string;
  vendorName: string | null;
  onChangeVendor: (text: string) => void;

  source: DataSourceType;
}

export default function VendorInput({
  label,
  placeholder,
  vendorName,
  onChangeVendor,
  source,
}: VendorInputType) {
  const isDark = useColorScheme() === "dark";

  return (
    <View style={styles.amountInputCardContainer}>
      <View style={styles.inputLabelContainer}>
        <Text
          style={[
            styles.inputLabelTextStyle,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          {label}
        </Text>
      </View>

      <View
        style={[
          styles.inputBox,
          {
            backgroundColor: isDark
              ? color.dark.TertiaryBackground
              : color.light.TertiaryBackground,
          },
        ]}
      >
        <Store
          color={isDark ? color.dark.Warning : color.light.Warning}
          size={fs * 20}
        />

        <TextInput
          placeholder={placeholder}
          placeholderTextColor={
            isDark ? color.dark.Warning : color.light.Warning
          }
          keyboardType="default"
          value={vendorName || ""}
          onChangeText={onChangeVendor}
          style={[
            styles.inputBoxFieldStyle,
            {
              color: isDark ? color.dark.Warning : color.light.Warning,
            },
          ]}
        />

        <View style={styles.aiAutoFilledIcon}>
          {source === "AI" && (
            <WandSparkles
              color={
                isDark
                  ? color.dark.PrimaryBlueAccent
                  : color.light.PrimaryBlueAccent
              }
              size={fs * 14}
            />
          )}
        </View>
        {/**/}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  amountInputCardContainer: {
    flex: 1,
  },

  inputLabelContainer: {
    marginBottom: hp * 0.01,
  },
  inputLabelTextStyle: {
    fontWeight: "500",
    fontSize: fs * 16,
  },

  inputBox: {
    height: hp * 0.065,
    backgroundColor: "red",
    borderRadius: sp * 3,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: wp * 0.03,
  },

  currencyTextStyle: {
    fontWeight: "500",
    fontSize: fs * 28,
  },

  inputBoxFieldStyle: {
    width: "90%",
    height: "80%",
    fontSize: fs * 18,
    borderRadius: sp * 3,
    paddingHorizontal: wp * 0.05,
    fontWeight: "600",
  },

  aiAutoFilledIcon: {
    position: "absolute",
    right: wp * 0.02,
  },
});
