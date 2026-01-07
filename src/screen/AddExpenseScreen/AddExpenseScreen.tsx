import { StyleSheet, useColorScheme, View } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import MainScreen from "../../component/MainScreen/MainScreen";
import ReceiptPreviewCard from "../../component/NewExpenseScreenComponents/ReceiptPreviewCard/ReceiptPreviewCard";
import AmountInputCard from "../../component/NewExpenseScreenComponents/AmountInputCard/AmountInputCard";
import VendorInput from "../../component/NewExpenseScreenComponents/VendorInput/VendorInput";
import DateTimeRow from "../../component/NewExpenseScreenComponents/DateTimeRow/DateTimeRow";
import CategorySelector from "../../component/NewExpenseScreenComponents/CategorySelector/CategorySelector";
import NotesInput from "../../component/NewExpenseScreenComponents/NotesInput/NotesInput";
import Button from "../../component/Button/Button";
import { createCategory, getCategories } from "../../storage/categoryRepo";
import { CategoryDataType } from "../../types/categoryDataType";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { color } from "../../constant/COLOR";
import { hp } from "../../constant/RESPONSIVE";
import { ImageObject } from "@dariyd/react-native-document-scanner";
import { TransactionPayloadType } from "../../types/transactionDataType";
import { getExpenses } from "../../storage/expenseRepo";
import { useAddTransaction } from "../../hook/useAddTransaction";
import { useCategories } from "../../MockData/useCategories";

export default function AddExpenseScreen({ navigation }: never) {
  const isDark = useColorScheme() === "dark";

  // field local data
  const [imageData, setImageData] = useState<ImageObject | null>(null);
  const [amountSpent, setAmountSpent] = useState<string | null>("");
  const [vendorName, setVendorName] = useState<string | null>("");
  const [transactionDateTime, setTransactionDateTime] = useState<Date>(
    new Date(),
  );
  const [selectedCategory, setSelectedCategory] = useState<
    number | undefined
  >();
  const [note, setNote] = useState<string | undefined>("");

  // fetched data
  // const [categoryData, setCategoryData] = useState<CategoryDataType[]>([]);

  // custom hooks
  const clearForm = useCallback(() => {
    setImageData(null);
    setAmountSpent("");
    setVendorName("");
    setTransactionDateTime(new Date());
    setSelectedCategory(undefined);
    setNote("");
  }, []);
  const { submit, isSubmitting } = useAddTransaction({
    imageData,
    amountSpent,
    vendorName,
    transactionDateTime,
    selectedCategory,
    note,
    clearForm,
  });
  const { categories: categoryData, loading: isCategoryLoading } =
    useCategories();

  // visaul disableing
  const isFormValid =
    amountSpent &&
    Number(amountSpent) > 0 &&
    vendorName &&
    selectedCategory !== undefined;

  return (
    <>
      <KeyboardAwareScrollView
        style={{
          backgroundColor: isDark
            ? color.dark.PrimaryBackground
            : color.light.PrimaryBackground,
        }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingVertical: hp * 0.02,
        }}
        keyboardDismissMode="interactive"
      >
        <MainScreen>
          <ReceiptPreviewCard
            imageData={imageData}
            setImageData={setImageData}
          />

          <AmountInputCard
            label={"Amount"}
            placeholder="Amount spent"
            amountSpent={amountSpent}
            setAmountSpent={setAmountSpent}
          />

          <VendorInput
            label="Vendor"
            placeholder="Vendor name"
            vendorName={vendorName}
            setVendorName={setVendorName}
          />

          <DateTimeRow
            transactionDateTime={transactionDateTime}
            setTransactionDateTime={setTransactionDateTime}
          />

          <CategorySelector
            isCategoryLoading={isCategoryLoading}
            categoryData={categoryData}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            label="Category"
          />

          <NotesInput
            note={note}
            setNote={setNote}
            label="Note"
            placeholder="Add detials..."
          />

          <View style={styles.submitBtnGroup}>
            <View style={{ width: "48%" }}>
              <Button
                title="clear"
                isPrimary={false}
                onPress={() => clearForm()}
              />
            </View>

            <View style={{ width: "48%" }}>
              <Button
                title="submit"
                isPrimary
                onPress={submit}
                isLoading={isSubmitting}
                isDisabled={!isFormValid || isSubmitting}
              />
            </View>
          </View>
        </MainScreen>
      </KeyboardAwareScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  submitBtnGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: hp * 0.03,
  },
});
