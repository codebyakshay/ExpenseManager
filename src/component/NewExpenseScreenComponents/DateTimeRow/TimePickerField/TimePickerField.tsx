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
import { fs, hp, wp } from "../../../../constant/RESPONSIVE";
import Button from "../../../Button/Button";
import { Clock5 } from "lucide-react-native";
import { styles } from "./styles";

interface TimePickerFieldType {
  label: string;
  transactionDateTime: Date;
  setTransactionDateTime: Dispatch<React.SetStateAction<Date>>;
}

export default function TimePickerField({
  label,
  transactionDateTime,
  setTransactionDateTime,
}: TimePickerFieldType) {
  const isDark = useColorScheme() === "dark";
  const [show, setShow] = useState(false);

  // temp state always derived from single source of truth
  const [tempTime, setTempTime] = useState<Date>(transactionDateTime);

  // keep tempTime synced when modal opens
  useEffect(() => {
    if (show) {
      setTempTime(transactionDateTime);
    }
  }, [show, transactionDateTime]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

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
        <Clock5
          color={isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue}
          size={fs * 20}
        />

        <Text
          style={{
            color: isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue,
          }}
        >
          {formatTime(transactionDateTime)}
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
                  ? color.dark.TertiaryBackground
                  : color.light.TertiaryBackground,
                padding: 20,
              }}
            >
              <DateTimePicker
                value={tempTime}
                mode="time"
                display="spinner"
                onChange={(e, selected) => {
                  if (selected) setTempTime(selected);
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
                      updated.setHours(
                        tempTime.getHours(),
                        tempTime.getMinutes(),
                        0,
                        0,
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
