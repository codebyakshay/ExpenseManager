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
import { Clock5 } from "lucide-react-native";

interface TimePickerFieldType {
  time: string;
  setTime: Dispatch<React.SetStateAction<string>>;
  label: string;
}

export default function TimePickerField({
  time,
  setTime,
  label,
}: TimePickerFieldType) {
  const isDark = useColorScheme() === "dark";
  const [show, setShow] = useState(false);

  // Convert time string → Date object
  const getInitialTime = () => {
    if (!time) return new Date();
    const [hours, minutes] = time.split(":").map(Number);
    const d = new Date();
    d.setHours(hours);
    d.setMinutes(minutes);
    return d;
  };

  const [tempTime, setTempTime] = useState<Date>(getInitialTime());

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
          color={isDark ? color.dark.PrimaryText : color.light.PrimaryText}
        />

        <Text
          style={{
            color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
          }}
        >
          {time || "Select Time"}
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
                    setTime(formatTime(tempTime));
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
    justifyContent: "flex-start",
    gap: wp * 0.04,
    paddingHorizontal: wp * 0.04,
  },
});
