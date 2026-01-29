import { Text, TouchableOpacity, useColorScheme, View } from "react-native";
import { styles } from "./styles";
import React from "react";
import { color } from "../../constant/COLOR";
import { TransactionWithCategory } from "../../types/transactionDataType";
import { formatTimeFromTimestamp } from "../../util/formatTime";
import { hexToRgbaFromPercent } from "../../util/color";
import { CATEGORY_ICONS } from "../../constant/CATEGORYICONS";
import { CircleCheck, Clock, TriangleAlert } from "lucide-react-native";
import { fs } from "../../constant/RESPONSIVE";
import { capitalize, truncate } from "../../util/string";
import { useAppStore } from "../../store/useAppStore";
import { useNavigation } from "@react-navigation/native";

type SyncStatus = "synced" | "pending" | "failed";

interface TransactionItem extends TransactionWithCategory {}

const TransactionItem = React.memo(function TransactionItem({
  id,
  vendor_name,
  amount,
  category_name,
  category_color,
  category_color_light,
  category_icon_name,
  transaction_timestamp,
  sync_status,
}: TransactionWithCategory) {
  const navigation = useNavigation<any>();
  // OPTIMIZATION: Only subscribe to currencyData, not the whole state
  const currencyData = useAppStore((state) => state.currencyData);
  const isDark = useColorScheme() === "dark";

  const Icon = CATEGORY_ICONS[category_icon_name];

  const statusColor = getTransactionStatusColor(sync_status, isDark);

  function getTransactionStatusIcon(status: SyncStatus, iconColor: string) {
    const iconMap = {
      pending: <Clock size={fs * 12} strokeWidth={2} color={iconColor} />,
      failed: (
        <TriangleAlert size={fs * 12} strokeWidth={2} color={iconColor} />
      ),
      synced: <CircleCheck size={fs * 12} strokeWidth={2} color={iconColor} />,
    };

    return iconMap[status];
  }

  function getTransactionStatusColor(status: SyncStatus, isDark: boolean) {
    const colorMap = {
      pending: {
        dark: color.dark.Warning,
        light: color.light.Warning,
      },
      failed: {
        dark: color.dark.Error,
        light: color.light.Error,
      },
      synced: {
        dark: color.dark.SuccessSynced,
        light: color.light.SuccessSynced,
      },
    };

    return colorMap[status][isDark ? "dark" : "light"];
  }

  const primaryTextColor = isDark
    ? color.dark.PrimaryText
    : color.light.PrimaryText;

  const secondaryTextColor = isDark
    ? color.dark.SecondaryText
    : color.light.SecondaryText;

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("Transaction Detail", { transactionId: id })
      }
      style={[
        styles.itemContainer,
        {
          backgroundColor: isDark
            ? color.dark.SecondaryBackground
            : color.light.SecondaryBackground,
        },
      ]}
    >
      <View style={styles.iconAndTransactionDetailContainer}>
        <View
          style={[
            styles.categoryIconContainer,
            {
              backgroundColor: hexToRgbaFromPercent(category_color, 25),
              borderColor: hexToRgbaFromPercent(category_color, 80),
            },
          ]}
        >
          {
            <Icon
              color={isDark ? category_color : category_color_light}
              size={fs * 18}
            />
          }
        </View>

        <View style={styles.TransactionDetailContainer}>
          <Text style={[styles.itemTextStyle, { color: primaryTextColor }]}>
            {truncate(vendor_name, 18)}
          </Text>
          <View style={styles.timeAndCategoryContainer}>
            <Text style={[styles.timeTextStyle, { color: secondaryTextColor }]}>
              {formatTimeFromTimestamp(transaction_timestamp)}
            </Text>
            <Text style={[styles.timeTextStyle, { color: secondaryTextColor }]}>
              &bull;
            </Text>
            <Text style={[styles.timeTextStyle, { color: secondaryTextColor }]}>
              {truncate(category_name, 16)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.TransactionAmountAndStatusContainer}>
        <View>
          <Text
            style={[styles.itemAmountTextStyle, { color: primaryTextColor }]}
          >
            {currencyData ? currencyData.currencySymb : "$"}
            {amount}
          </Text>
        </View>
        <View style={styles.statusContainer}>
          <Text style={[styles.statusTextStyle, { color: statusColor }]}>
            {capitalize(sync_status)}
          </Text>
          {getTransactionStatusIcon(sync_status, statusColor)}
        </View>
      </View>
    </TouchableOpacity>
  );
});

export default TransactionItem;
