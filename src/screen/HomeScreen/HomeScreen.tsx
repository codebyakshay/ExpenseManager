import { StyleSheet, View } from "react-native";
import MainScreen from "../../component/MainScreen/MainScreen";
import MonthFilterRow from "../../component/NewExpenseScreenComponents/MonthFilterRow/MonthFilterRow";
import PageHeader from "../../component/PageHeader/PageHeader";
import TotalSpendingThisMonth from "../../component/TotalSpendingThisMonth/TotalSpendingThisMonth";
import { useState } from "react";
import TransactionList from "../../component/TransactionList/TransactionList";
import { formatTransactionDate } from "../../util/date";
import { MONTH } from "../../MockData/Months";

export default function HomeScreen() {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const selectedMonthName =
    MONTH.find((m) => m.value === selectedMonth)?.monthName ?? "";

  return (
    <MainScreen>
      <View style={styles.topContainer}>
        <View style={styles.headerContainer}>
          <PageHeader />
        </View>

        <View style={styles.totalSpendingContainer}>
          <TotalSpendingThisMonth monthName={selectedMonthName} />
        </View>

        <View style={styles.monthContainer}>
          <MonthFilterRow
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
          />
        </View>
      </View>

      <View style={styles.bottomContainer}>
        <TransactionList />
      </View>
    </MainScreen>
  );
}

const styles = StyleSheet.create({
  topContainer: {},
  headerContainer: {},

  monthContainer: {},

  totalSpendingContainer: {},

  bottomContainer: {
    flex: 1,
  },
});
