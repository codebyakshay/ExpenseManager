import { SectionList } from "react-native";
import { useMemo } from "react";
import { groupTransactionsByDate } from "../../util/transactionGrouping";
import { TransactionWithCategory } from "../../types/transactionDataType";
import TransactionSection from "./TransactionSection";
import TransactionItem from "./TransactionItem";

type TransactionListProps = {
  transactionData: TransactionWithCategory[];
};

export default function TransactionList({
  transactionData,
}: TransactionListProps) {
  const sections = useMemo(
    () =>
      groupTransactionsByDate(transactionData) as {
        title: string;
        data: TransactionWithCategory[];
      }[],
    [transactionData],
  );

  return (
    <>
      {
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id.toString()}
          renderSectionHeader={({ section }) => (
            <TransactionSection day={section.title} />
          )}
          renderItem={({ item }) => (
            <TransactionItem
              id={item.id}
              vendor_name={item.vendor_name}
              amount={item.amount}
              category_name={item.category_name}
              category_color={item.category_color}
              category_icon_name={item.category_icon_name}
              transaction_timestamp={item.transaction_timestamp}
              sync_status={item.sync_status}
            />
          )}
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={7}
        />
      }
    </>
  );
}
