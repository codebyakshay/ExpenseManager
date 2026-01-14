import { useColorScheme, View } from "react-native";
import { useCallback, useEffect, useState } from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { color } from "../../constant/COLOR";
import { hp } from "../../constant/RESPONSIVE";
import { ImageObject } from "@dariyd/react-native-document-scanner";
import { useAddTransaction } from "../../hook/useAddTransaction";
import { useCategories } from "../../hook/useCategories";
import { img } from "../../MockData/ImageData";
import { styles } from "./styles";
import { useReceiptProcessor } from "../../hook/useReceiptProcessor";
import { CategoryType } from "../../hook/useReceiptAi";

import MainScreen from "../../component/MainScreen/MainScreen";
import ReceiptPreviewCard from "../../component/NewExpenseScreenComponents/ReceiptPreviewCard/ReceiptPreviewCard";
import AmountInputCard from "../../component/NewExpenseScreenComponents/AmountInputCard/AmountInputCard";
import VendorInput from "../../component/NewExpenseScreenComponents/VendorInput/VendorInput";
import DateTimeRow from "../../component/NewExpenseScreenComponents/DateTimeRow/DateTimeRow";
import CategorySelector from "../../component/NewExpenseScreenComponents/CategorySelector/CategorySelector";
import NotesInput from "../../component/NewExpenseScreenComponents/NotesInput/NotesInput";
import Button from "../../component/Button/Button";
import { FullScreenLoader } from "../../component/FullScreenLoader/FullScreenLoader";

export default function AddExpenseScreen({ navigation }: never) {
  const isDark = useColorScheme() === "dark";
  const { run, isRunning, error } = useReceiptProcessor();

  // field local data
  const [imageData, setImageData] = useState<ImageObject | null>(img);
  const [amountSpent, setAmountSpent] = useState<string | null>("");
  const [vendorName, setVendorName] = useState<string | null>("");
  const [transactionDateTime, setTransactionDateTime] = useState<Date>(
    new Date(),
  );
  const [selectedCategory, setSelectedCategory] = useState<
    number | undefined
  >();
  const [note, setNote] = useState<string | undefined>("");

  // custom hooks
  const clearForm = useCallback(() => {
    setImageData(null);
    setAmountSpent("");
    setVendorName("");
    setTransactionDateTime(new Date());
    setSelectedCategory(undefined);
    setNote("");
  }, []);

  const { submit, isSubmitting, isFormValid } = useAddTransaction({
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

  const categoryForAi = categoryData.map((item) => {
    return {
      category_id: item.id!,
      category_name: item.category_name,
    };
  });

  const startScan = useCallback(
    async (imageUri: string, categories: CategoryType[]) => {
      try {
        const ocrResult = await run({ imageUri, categories });

        if (!ocrResult) {
          console.log("No AI result (offline or OCR failed)");
          return;
        }
        console.log("OCR AND AI RESULT", ocrResult);
        console.log("Vendor:", ocrResult.vendor_name);
        console.log("Category:", ocrResult.category_name);
        console.log("category id:", ocrResult.category_id);
      } catch (error) {
        console.error("Error in startScan:", error);
      }
    },
    [imageData],
  );

  // ai processing
  useEffect(() => {
    if (imageData) {
      startScan(imageData.uri, categoryForAi);
    }
  }, [imageData]);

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
        <FullScreenLoader visible={true} text="Processing receipt…" />

        <MainScreen>
          <View style={styles.fieldContainer}>
            <ReceiptPreviewCard
              imageData={imageData}
              setImageData={setImageData}
            />

            <View style={styles.amountAndVendorContainer}>
              <AmountInputCard
                label={"Amount"}
                placeholder="Amount"
                amountSpent={amountSpent}
                setAmountSpent={setAmountSpent}
              />

              <VendorInput
                label="Vendor"
                placeholder="Vendor"
                vendorName={vendorName}
                setVendorName={setVendorName}
              />
            </View>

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
          </View>
        </MainScreen>
      </KeyboardAwareScrollView>
    </>
  );
}
