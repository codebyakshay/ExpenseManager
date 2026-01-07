import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { color } from "../../../constant/COLOR";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";
import { ShoppingCart, Store, X } from "lucide-react-native";

interface VendorInputType {
  label: string;
  placeholder: string;
  vendorName: string | null;
  setVendorName: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function VendorInput({
  label,
  placeholder,
  vendorName,
  setVendorName,
}: VendorInputType) {
  const isDark = useColorScheme() === "dark";

  function clearText() {
    setVendorName("");
  }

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
        <ShoppingCart
          color={isDark ? color.dark.Warning : color.light.Warning}
        />

        <TextInput
          placeholder={placeholder}
          placeholderTextColor={
            isDark ? color.dark.Warning : color.light.Warning
          }
          keyboardType="default"
          value={vendorName as string}
          onChangeText={(t) => setVendorName(t)}
          style={[
            styles.inputBoxFieldStyle,
            {
              color: isDark ? color.dark.Warning : color.light.Warning,
            },
          ]}
        />

        {/* <WandSparkles /> */}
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
});
