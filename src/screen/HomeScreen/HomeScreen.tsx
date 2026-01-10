import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useState } from "react";
import { useMonthlySpending } from "../../hook/useMonthlySpending";
import { MONTH } from "../../MockData/Months";
import { useMonthlyTransactions } from "../../hook/useMonthlyTransactions";

import MainScreen from "../../component/MainScreen/MainScreen";
import MonthFilterRow from "../../component/NewExpenseScreenComponents/MonthFilterRow/MonthFilterRow";
import PageHeader from "../../component/PageHeader/PageHeader";
import TotalSpendingThisMonth from "../../component/TotalSpendingThisMonth/TotalSpendingThisMonth";
import TransactionList from "../../component/TransactionList/TransactionList";
import { useBackgroundTransactionSync } from "../../hook/useBackgroundTransactionSync";

export default function HomeScreen() {
  useBackgroundTransactionSync();

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const { data: transactions, loading } = useMonthlyTransactions(selectedMonth);

  const { currentMonthTotal, previousMonthTotal } =
    useMonthlySpending(selectedMonth);

  const selectedMonthName = MONTH[selectedMonth - 1]?.monthName ?? "";

  return (
    <MainScreen>
      <View style={styles.topContainer}>
        <View style={styles.headerContainer}>
          <PageHeader />
        </View>

        <View style={styles.totalSpendingContainer}>
          <TotalSpendingThisMonth
            monthName={selectedMonthName}
            amountThisMonth={currentMonthTotal}
            previusMonthAmount={previousMonthTotal}
          />
        </View>

        <View style={styles.monthContainer}>
          <MonthFilterRow
            selectedMonth={selectedMonth}
            setSelectedMonth={setSelectedMonth}
          />
        </View>
      </View>

      <View style={styles.bottomContainer}>
        {loading ? (
          <ActivityIndicator size={"small"} />
        ) : (
          <TransactionList transactionData={transactions} />
        )}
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
