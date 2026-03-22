import { Alert, useColorScheme, View } from "react-native";
import { useCallback, useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { color } from "../../constant/COLOR";
import { hp } from "../../constant/RESPONSIVE";
import { ImageObject } from "@dariyd/react-native-document-scanner";
import { useAddTransaction } from "../../hook/useAddTransaction";
import { useCategories } from "../../hook/useCategories";
import { styles } from "./styles";
import { useReceiptProcessor } from "../../hook/useReceiptProcessor";
import { CategoryType, ReceiptAIResult } from "../../hook/useReceiptAi";
import { FullScreenLoader } from "../../component/FullScreenLoader/FullScreenLoader";
import { useAppStore } from "../../store/useAppStore";

import MainScreen from "../../component/MainScreen/MainScreen";
import ReceiptPreviewCard from "../../component/NewExpenseScreenComponents/ReceiptPreviewCard/ReceiptPreviewCard";
import AmountInputCard from "../../component/NewExpenseScreenComponents/AmountInputCard/AmountInputCard";
import VendorInput from "../../component/NewExpenseScreenComponents/VendorInput/VendorInput";
import DateTimeRow from "../../component/NewExpenseScreenComponents/DateTimeRow/DateTimeRow";
import CategorySelector from "../../component/NewExpenseScreenComponents/CategorySelector/CategorySelector";
import NotesInput from "../../component/NewExpenseScreenComponents/NotesInput/NotesInput";
import Button from "../../component/Button/Button";
import * as RNFS from "react-native-fs";

export type DataSourceType = "AI" | "USER" | null;

export default function AddExpenseScreen({}: never) {
  const navigation = useNavigation();
  const isDark = useColorScheme() === "dark";

  const [imageData, setImageData] = useState<ImageObject | null>(null);
  const [amountSpent, setAmountSpent] = useState<string | null>("");
  const [vendorName, setVendorName] = useState<string | null>("");
  const [vendorSource, setVendorSource] = useState<DataSourceType>(null);
  const [transactionDateTime, setTransactionDateTime] = useState<Date>(
    new Date(),
  );
  const [selectedCategory, setSelectedCategory] = useState<
    number | undefined
  >();
  const [categorySource, setCategorySource] = useState<DataSourceType>(null);
  const [note, setNote] = useState<string | undefined>("");
  const [extrectedReceiptData, setExtrectedReceiptData] =
    useState<ReceiptAIResult | null>();

  const autoScan = useAppStore((state) => state.autoScan);
  const { run, isRunning, stage } = useReceiptProcessor();

  const loaderText =
    stage === "ocr"
      ? "Reading receipt…"
      : stage === "ai"
      ? "Analyzing details…"
      : undefined;

  const clearForm = useCallback(() => {
    setImageData(null);
    setAmountSpent("");
    setVendorName("");
    setTransactionDateTime(new Date());
    setSelectedCategory(undefined);
    setNote("");
    setExtrectedReceiptData(null);
    setVendorSource(null);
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
        if (autoScan) {
          await startScan(image.uri, categoryForAi);
        }
      } catch (error) {
        console.error("Error checking image size:", error);
        // Fallback: proceed anyway if stat fails
        setImageData(image);
        if (autoScan) {
          await startScan(image.uri, categoryForAi);
        }
      }
    },
    [categoryForAi, startScan, autoScan],
  );

  const handleVendorChange = useCallback(
    (text: string) => {
      setVendorName(text);

      if (vendorSource === "AI") {
        setVendorSource("USER");
      }
    },
    [vendorSource],
  );

  const handleCategoryChange = useCallback(
    (id: number | undefined) => {
      setSelectedCategory(id);

      if (categorySource === "AI") {
        setCategorySource("USER");
      }
    },
    [categorySource],
  );

  useEffect(() => {
    const unsubscribe = navigation.addListener("blur", () => {
      clearForm();
    });

    return unsubscribe;
  }, [navigation, clearForm]);

  useEffect(() => {
    if (!extrectedReceiptData) return;

    const { vendor_name, category_id, detectedDates, detectedTimes } =
      extrectedReceiptData;

    if (vendor_name) {
      setVendorName(vendor_name);
      setVendorSource("AI");
    }

    if (category_id) {
      setSelectedCategory(category_id);
      setCategorySource("AI");
    }

    // Process Date and Time
    if (detectedDates && detectedDates.length > 0) {
      let parsedDate = new Date(detectedDates[0]);

      if (detectedTimes && detectedTimes.length > 0) {
        const timeStr = detectedTimes[0];
        // Time format comes from Native module: "08:34 PM" or "12:30 AM"
        const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
        if (match) {
          let hours = parseInt(match[1]);
          const minutes = parseInt(match[2]);
          const ampm = match[3].toUpperCase();

          if (ampm === "PM" && hours < 12) hours += 12;
          if (ampm === "AM" && hours === 12) hours = 0;

          parsedDate.setHours(hours, minutes, 0, 0);
        }
      }

      setTransactionDateTime(parsedDate);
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
                source={vendorSource}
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
              setSelectedCategory={handleCategoryChange}
              label="Category"
              source={categorySource}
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
