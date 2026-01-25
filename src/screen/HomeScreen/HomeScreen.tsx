import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useState } from "react";
import { useMonthlySpending } from "../../hook/useMonthlySpending";
import { MONTH } from "../../MockData/Months";
import { useMonthlyTransactions } from "../../hook/useMonthlyTransactions";
import { useBackgroundTransactionSync } from "../../hook/useBackgroundTransactionSync";

import MainScreen from "../../component/MainScreen/MainScreen";
import MonthFilterRow from "../../component/NewExpenseScreenComponents/MonthFilterRow/MonthFilterRow";
import PageHeader from "../../component/PageHeader/PageHeader";
import TotalSpendingThisMonth from "../../component/TotalSpendingThisMonth/TotalSpendingThisMonth";
import TransactionList from "../../component/TransactionList/TransactionList";
import { dumpMMKV } from "../../util/debugMmkv";

export default function HomeScreen() {
  useBackgroundTransactionSync();

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const {
    data: transactions,
    loading,
    loadMore,
    isFetchingMore,
  } = useMonthlyTransactions(selectedMonth);
  const { currentMonthTotal, previousMonthTotal } =
    useMonthlySpending(selectedMonth);
  const selectedMonthName = MONTH[selectedMonth - 1]?.monthName ?? "";

  // dumpMMKV();
  return (
    <MainScreen>
      <PageHeader />

      <TotalSpendingThisMonth
        monthName={selectedMonthName}
        amountThisMonth={currentMonthTotal}
        previusMonthAmount={previousMonthTotal}
      />

      <MonthFilterRow
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
      />

      <View style={styles.bottomContainer}>
        {loading ? (
          <ActivityIndicator size={"small"} />
        ) : (
          <TransactionList
            transactionData={transactions}
            onEndReached={loadMore}
            isFetchingMore={isFetchingMore}
          />
        )}
      </View>
    </MainScreen>
  );
}

const styles = StyleSheet.create({
  bottomContainer: {
    flex: 1,
  },
});
