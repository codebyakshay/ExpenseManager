import { ActivityIndicator, SectionList, View } from "react-native";
import { useMemo } from "react";
import { groupTransactionsByDate } from "../../util/transactionGrouping";
import { TransactionWithCategory } from "../../types/transactionDataType";
import TransactionSection from "./TransactionSection";
import TransactionItem from "./TransactionItem";
import { hp } from "../../constant/RESPONSIVE";

type TransactionListProps = {
  transactionData: TransactionWithCategory[];
  onEndReached?: () => void;
  isFetchingMore?: boolean;
};

export default function TransactionList({
  transactionData,
  onEndReached = () => {},
  isFetchingMore = false,
}: TransactionListProps) {
  const sections = useMemo(
    () =>
      groupTransactionsByDate(transactionData) as {
        title: string;
        data: TransactionWithCategory[];
      }[],
    [transactionData],
  );

  const renderFooter = () => {
    if (!isFetchingMore) return <View style={{ height: hp * 0.05 }} />;
    return (
      <View style={{ paddingVertical: hp * 0.02 }}>
        <ActivityIndicator size="small" />
      </View>
    );
  };

  return (
    <>
      <SectionList
        sections={sections}
        keyExtractor={(item, index) => item.id.toString() + index}
        renderSectionHeader={({ section }) => (
          <TransactionSection day={section.title} />
        )}
        renderItem={({ item }) => (
          <TransactionItem
            local_transaction_id=""
            id={item.id}
            vendor_name={item.vendor_name}
            amount={item.amount}
            category_name={item.category_name}
            category_color={item.category_color}
            category_color_light={item.category_color_light}
            category_icon_name={item.category_icon_name}
            transaction_timestamp={item.transaction_timestamp}
            sync_status={item.sync_status}
          />
        )}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={10}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
      />
    </>
  );
}
