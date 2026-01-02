import { SectionList, View } from "react-native";
import React from "react";
import TransactionSection from "./TransactionSection";
import TransactionItem from "./TransactionItem";
import { groupTransactionsByDate } from "../../util/groupTransactions";
import { transactions } from "../../MockData/Data";

export default function TransactionList() {
  const sections = groupTransactionsByDate(transactions);

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item, index) => item.transactionName + index}
      renderSectionHeader={({ section }) => (
        <TransactionSection day={section.title} />
      )}
      renderItem={({ item }) => (
        <TransactionItem
          transactionName={item.transactionName}
          transactionAmount={item.transactionAmount}
          transactionCategory={item.transactionCategory}
          transactionTime={item.transactionTime}
          transactionSyncStatus={item.transactionSyncStatus}
        />
      )}
      stickySectionHeadersEnabled={false}
      showsVerticalScrollIndicator={false}
      // 🚀 PERFORMANCE BOOSTERS
      initialNumToRender={8}
      maxToRenderPerBatch={8}
      windowSize={7}
      removeClippedSubviews={true}
    />
  );
}
