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
import { Dispatch, useEffect, useState } from "react";
import { color } from "../../../../constant/COLOR";
import { fs, hp, sp, wp } from "../../../../constant/RESPONSIVE";
import Button from "../../../Button/Button";
import { CalendarMinus2, ShoppingCart } from "lucide-react-native";
import { styles } from "./styles";

interface DatePickerFieldType {
  label: string;
  transactionDateTime: Date;
  setTransactionDateTime: Dispatch<React.SetStateAction<Date>>;
}

export default function DatePickerField({
  label,
  transactionDateTime,
  setTransactionDateTime,
}: DatePickerFieldType) {
  const isDark = useColorScheme() === "dark";
  const [show, setShow] = useState(false);

  // temp state always derived from single source of truth
  const [tempDate, setTempDate] = useState<Date>(transactionDateTime);

  // keep tempDate in sync when modal opens
  useEffect(() => {
    if (show) {
      setTempDate(transactionDateTime);
    }
  }, [show, transactionDateTime]);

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
          color={isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue}
          size={fs * 20}
        />

        <Text
          style={{
            color: isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue,
          }}
        >
          {transactionDateTime.toDateString()}
        </Text>
      </TouchableOpacity>

      {show && (
        <Modal transparent animationType="slide">
          <Pressable
            style={{ flex: 1, justifyContent: "flex-end" }}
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
                onChange={(e, d) => {
                  if (d) setTempDate(d);
                }}
              />

              <View style={{ minHeight: hp * 0.1, gap: wp * 0.02 }}>
                <Button
                  title="Cancel"
                  onPress={() => setShow(false)}
                  isPrimary={false}
                />

                <Button
                  title="Confirm"
                  onPress={() => {
                    setTransactionDateTime((prev) => {
                      const updated = new Date(prev);
                      updated.setFullYear(
                        tempDate.getFullYear(),
                        tempDate.getMonth(),
                        tempDate.getDate(),
                      );
                      return updated;
                    });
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
