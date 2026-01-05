import {
  View,
  Text,
  Pressable,
  Modal,
  useColorScheme,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Dispatch, useState } from "react";
import { color } from "../../../../constant/COLOR";
import { fs, hp, sp, wp } from "../../../../constant/RESPONSIVE";
import Button from "../../../Button/Button";
import { CalendarMinus2, ShoppingCart } from "lucide-react-native";

interface DatePickerFieldType {
  date: Date;
  setDate: Dispatch<React.SetStateAction<Date>>;
  label: string;
}

export default function DatePickerField({
  date,
  setDate,
  label,
}: DatePickerFieldType) {
  const isDark = useColorScheme() === "dark";
  const [show, setShow] = useState(false);
  const [tempDate, setTempDate] = useState(date);

  return (
    <View style={styles.pickerBtnContainer}>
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

      <TouchableOpacity
        style={[
          styles.inputBox,
          {
            backgroundColor: isDark
              ? color.dark.TertiaryBackground
              : color.light.TertiaryBackground,
          },
        ]}
        onPress={() => setShow(true)}
      >
        <CalendarMinus2
          color={isDark ? color.dark.PrimaryText : color.light.PrimaryText}
        />

        <Text
          style={{
            color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
          }}
        >
          {date.toDateString()}
        </Text>
      </TouchableOpacity>

      {show && (
        <Modal transparent animationType="slide">
          <Pressable
            style={{
              flex: 1,
              justifyContent: "flex-end",
            }}
            onPress={() => setShow(false)}
          >
            <View
              style={{
                backgroundColor: isDark
                  ? color.dark.SecondaryBackground
                  : color.light.SecondaryBackground,
                padding: 20,
              }}
            >
              <DateTimePicker
                value={tempDate}
                mode="date"
                display="spinner"
                onChange={(e, d) => d && setTempDate(d)}
              />

              <View style={{ minHeight: hp * 0.1, gap: wp * 0.02 }}>
                <Button
                  title="Cancle"
                  onPress={() => setShow(false)}
                  isPrimary={false}
                />
                <Button
                  title="Confirm"
                  onPress={() => {
                    setDate(tempDate);
                    setShow(false);
                  }}
                />
              </View>
            </View>
          </Pressable>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pickerBtnContainer: {
    width: "48%",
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
    gap: wp * 0.04,
  },
});
