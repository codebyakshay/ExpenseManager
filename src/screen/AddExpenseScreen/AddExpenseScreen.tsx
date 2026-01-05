import { StyleSheet, useColorScheme, View } from "react-native";
import React, { useEffect, useState } from "react";
import MainScreen from "../../component/MainScreen/MainScreen";
import ReceiptPreviewCard from "../../component/NewExpenseScreenComponents/ReceiptPreviewCard/ReceiptPreviewCard";
import AmountInputCard from "../../component/NewExpenseScreenComponents/AmountInputCard/AmountInputCard";
import VendorInput from "../../component/NewExpenseScreenComponents/VendorInput/VendorInput";
import DateTimeRow from "../../component/NewExpenseScreenComponents/DateTimeRow/DateTimeRow";
import CategorySelector from "../../component/NewExpenseScreenComponents/CategorySelector/CategorySelector";
import NotesInput from "../../component/NewExpenseScreenComponents/NotesInput/NotesInput";
import Button from "../../component/Button/Button";
import {
  createCategory,
  deleteAllCategory,
  getCategories,
} from "../../storage/categoryRepo";
import { CategoryDataType } from "../../types/categoryDataType";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { color } from "../../constant/COLOR";
import { hp, wp } from "../../constant/RESPONSIVE";
import { categoryData as cd } from "../../MockData/CATEGORY";

export default function AddExpenseScreen() {
  const isDark = useColorScheme() === "dark";
  const [amountSpent, setAmountSpent] = useState<string | null>("");
  const [vendorName, setVendorName] = useState<string | null>("");

  const [date, setDate] = useState<Date>(new Date());
  const [time, setTime] = useState("");

  const [selectedCategory, setSelectedCategory] = useState<
    number | undefined
  >();
  const [categoryData, setCategoryData] = useState<CategoryDataType[]>([]);

  const [note, setNote] = useState<string | undefined>("");

  async function getCategoryData() {
    try {
      const result = await getCategories();
      if (result.length > 0) return setCategoryData(result);
    } catch (error) {
      console.error(error);
    }
  }

  async function clearCategory() {
    await deleteAllCategory();
  }

  useEffect(() => {
    getCategoryData();
  }, []);

  return (
    <>
      <KeyboardAwareScrollView
        style={{
          backgroundColor: isDark
            ? color.dark.PrimaryBackground
            : color.light.PrimaryBackground,
        }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          {
            // paddingBottom: -(hp * 2),
          }
        }
        keyboardDismissMode="interactive"
      >
        <MainScreen>
          <ReceiptPreviewCard />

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
            date={date}
            setDate={setDate}
            time={time}
            setTime={setTime}
          />

          <CategorySelector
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
                onPress={getCategoryData}
              />
            </View>

            <View style={{ width: "48%" }}>
              <Button title="submit" isPrimary />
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
