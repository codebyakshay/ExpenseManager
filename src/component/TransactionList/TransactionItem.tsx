import { Text, useColorScheme, View } from "react-native";
import { styles } from "./styles";
import { color } from "../../constant/COLOR";
import { CircleCheck, Clock, TriangleAlert } from "lucide-react-native";
import { fs } from "../../constant/RESPONSIVE";
import { capitalize } from "../../util/string";

type SyncStatus = "synced" | "pending" | "failed";

export interface TransactionItemType {
  transactionName: string;
  transactionTime: string;
  transactionCategory: string;
  transactionAmount: number;
  transactionSyncStatus: SyncStatus;
}

export default function TransactionItem({
  transactionName,
  transactionTime,
  transactionCategory,
  transactionAmount,
  transactionSyncStatus,
}: TransactionItemType) {
  const isDark = useColorScheme() === "dark";

  const statusColor = getTransactionStatusColor(transactionSyncStatus, isDark);

  function getTransactionStatusIcon(
    status: "pending" | "failed" | "synced",
    color: string,
  ) {
    const iconMap = {
      pending: <Clock size={fs * 16} strokeWidth={2} color={statusColor} />,
      failed: (
        <TriangleAlert size={fs * 16} strokeWidth={2} color={statusColor} />
      ),
      synced: (
        <CircleCheck size={fs * 16} strokeWidth={2} color={statusColor} />
      ),
    };

    return iconMap[status];
  }

  function getTransactionStatusColor(
    status: "pending" | "failed" | "synced",
    isDark: boolean,
  ) {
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
    <View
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
              backgroundColor: isDark
                ? color.dark.TertiaryBackground
                : color.light.TertiaryBackground,
            },
          ]}
        ></View>
        <View style={styles.TransactionDetailContainer}>
          <Text style={[styles.itemTextStyle, { color: primaryTextColor }]}>
            {transactionName}
          </Text>
          <View style={styles.timeAndCategoryContainer}>
            <Text style={[styles.timeTextStyle, { color: secondaryTextColor }]}>
              {transactionTime}
            </Text>
            <Text style={[styles.timeTextStyle, { color: secondaryTextColor }]}>
              &bull;
            </Text>
            <Text style={[styles.timeTextStyle, { color: secondaryTextColor }]}>
              {transactionCategory}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.TransactionAmountAndStatusContainer}>
        <View>
          <Text
            style={[styles.itemAmountTextStyle, { color: primaryTextColor }]}
          >
            ${transactionAmount}
          </Text>
        </View>
        <View style={styles.statusContainer}>
          <Text style={[styles.statusTextStyle, { color: statusColor }]}>
            {capitalize(transactionSyncStatus)}
          </Text>
          {getTransactionStatusIcon(transactionSyncStatus, secondaryTextColor)}
        </View>
      </View>
    </View>
  );
}
