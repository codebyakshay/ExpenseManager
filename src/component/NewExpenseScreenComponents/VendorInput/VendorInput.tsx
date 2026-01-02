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
          color={isDark ? color.dark.PrimaryText : color.light.PrimaryText}
        />

        <TextInput
          placeholder={placeholder}
          placeholderTextColor={
            isDark ? color.dark.TertiaryText : color.light.TertiaryText
          }
          keyboardType="numeric"
          value={vendorName as string}
          onChangeText={(t) => setVendorName(t)}
          style={[
            styles.inputBoxFieldStyle,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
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
    width: "100%",
  },

  inputLabelContainer: {
    marginVertical: hp * 0.01,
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
  },

  currencyTextStyle: {
    fontWeight: "500",
    fontSize: fs * 28,
  },

  inputBoxFieldStyle: {
    width: "90%",
    height: "80%",
    fontSize: fs * 22,
    borderRadius: sp * 3,
    paddingHorizontal: wp * 0.05,
  },
});
