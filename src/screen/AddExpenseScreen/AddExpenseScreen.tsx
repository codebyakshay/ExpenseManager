import { Alert, useColorScheme, View } from "react-native";
import { useCallback, useEffect, useState } from "react";
import * as RNFS from "react-native-fs";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { color } from "../../constant/COLOR";
import { hp } from "../../constant/RESPONSIVE";
import { ImageObject } from "@dariyd/react-native-document-scanner";
import { useAddTransaction } from "../../hook/useAddTransaction";
import { useCategories } from "../../hook/useCategories";
import { styles } from "./styles";
import { useReceiptProcessor } from "../../hook/useReceiptProcessor";
import { CategoryType, ReceiptAIResult } from "../../hook/useReceiptAi";

import MainScreen from "../../component/MainScreen/MainScreen";
import ReceiptPreviewCard from "../../component/NewExpenseScreenComponents/ReceiptPreviewCard/ReceiptPreviewCard";
import AmountInputCard from "../../component/NewExpenseScreenComponents/AmountInputCard/AmountInputCard";
import VendorInput from "../../component/NewExpenseScreenComponents/VendorInput/VendorInput";
import DateTimeRow from "../../component/NewExpenseScreenComponents/DateTimeRow/DateTimeRow";
import CategorySelector from "../../component/NewExpenseScreenComponents/CategorySelector/CategorySelector";
import NotesInput from "../../component/NewExpenseScreenComponents/NotesInput/NotesInput";
import Button from "../../component/Button/Button";
import { FullScreenLoader } from "../../component/FullScreenLoader/FullScreenLoader";

export type DataSourceType = "AI" | "USER" | null;

export default function AddExpenseScreen({}: never) {
  const isDark = useColorScheme() === "dark";
  const { run, isRunning, stage } = useReceiptProcessor();

  const loaderText =
    stage === "ocr"
      ? "Reading receipt…"
      : stage === "ai"
      ? "Analyzing details…"
      : undefined;

  // field local data
  const [imageData, setImageData] = useState<ImageObject | null>(null);
  const [amountSpent, setAmountSpent] = useState<string | null>("");
  const [dataSource, setDataSource] = useState<DataSourceType>(null);
  const [vendorName, setVendorName] = useState<string | null>("");
  const [transactionDateTime, setTransactionDateTime] = useState<Date>(
    new Date(),
  );
  const [selectedCategory, setSelectedCategory] = useState<
    number | undefined
  >();
  const [note, setNote] = useState<string | undefined>("");
  const [extrectedReceiptData, setExtrectedReceiptData] =
    useState<ReceiptAIResult | null>();

  const clearForm = useCallback(() => {
    setImageData(null);
    setAmountSpent("");
    setVendorName("");
    setTransactionDateTime(new Date());
    setSelectedCategory(undefined);
    setNote("");
  }, []);

  // custom hooks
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
          console.error("No AI result (offline or OCR failed)");
          return;
        }
        setExtrectedReceiptData(ocrResult);
      } catch (error) {
        console.error("Error in startScan:", error);
      }
    },
    [run],
  );

  const handleImageSelected = useCallback(
    async (image: ImageObject) => {
      try {
        const stats = await RNFS.stat(image.uri);
        const fileSizeInMB = stats.size / (1024 * 1024);

        if (fileSizeInMB > 5) {
          Alert.alert(
            "Image Too Large",
            "This image is larger than 5MB. Please capture a lower resolution photo or a clearer receipt.",
          );
          return;
        }

        setImageData(image);
        await startScan(image.uri, categoryForAi);
      } catch (error) {
        console.error("Error checking image size:", error);
        // Fallback: proceed anyway if stat fails
        setImageData(image);
        await startScan(image.uri, categoryForAi);
      }
    },
    [categoryForAi, startScan],
  );

  const handleVendorChange = useCallback(
    (text: string) => {
      setVendorName(text);

      if (dataSource === "AI") {
        setDataSource("USER");
      }
    },
    [dataSource],
  );

  useEffect(() => {
    if (!extrectedReceiptData) return;

    const { vendor_name, category_id } = extrectedReceiptData;

    if (vendor_name) {
      setVendorName(vendor_name);
      setDataSource("AI");
    }

    if (typeof category_id === "number") {
      setSelectedCategory(Number(category_id));
    }
  }, [extrectedReceiptData]);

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
        <FullScreenLoader visible={isRunning} text={loaderText} />

        <MainScreen>
          <View style={styles.fieldContainer}>
            <ReceiptPreviewCard
              imageData={imageData}
              onImageSelected={handleImageSelected}
              textExtractStatus={
                extrectedReceiptData?.category_id ? "complete" : "pending"
              }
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
                onChangeVendor={handleVendorChange}
                source={dataSource}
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
              source={dataSource}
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
