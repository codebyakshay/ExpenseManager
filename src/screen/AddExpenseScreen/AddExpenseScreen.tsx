import {
  useColorScheme,
  View,
  NativeModules,
  Image,
  ImageProps,
} from "react-native";
import { useCallback, useState } from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { color } from "../../constant/COLOR";
import { hp } from "../../constant/RESPONSIVE";
import { ImageObject } from "@dariyd/react-native-document-scanner";
import { useAddTransaction } from "../../hook/useAddTransaction";
import { useCategories } from "../../hook/useCategories";
import { img } from "../../MockData/ImageData";
import { styles } from "./styles";
import { useFocusEffect } from "@react-navigation/native";

import MainScreen from "../../component/MainScreen/MainScreen";
import ReceiptPreviewCard from "../../component/NewExpenseScreenComponents/ReceiptPreviewCard/ReceiptPreviewCard";
import AmountInputCard from "../../component/NewExpenseScreenComponents/AmountInputCard/AmountInputCard";
import VendorInput from "../../component/NewExpenseScreenComponents/VendorInput/VendorInput";
import DateTimeRow from "../../component/NewExpenseScreenComponents/DateTimeRow/DateTimeRow";
import CategorySelector from "../../component/NewExpenseScreenComponents/CategorySelector/CategorySelector";
import NotesInput from "../../component/NewExpenseScreenComponents/NotesInput/NotesInput";
import Button from "../../component/Button/Button";
import { cleanOCRLines, groupOCRIntoLines } from "../../util/groupOCRIntoLines";

export default function AddExpenseScreen({ navigation }: never) {
  const isDark = useColorScheme() === "dark";
  const { VisionTextModule } = NativeModules;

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

  const [extractedTextOCR, setExtractedTextOCR] = useState<string | null>("");
  const [isTextExtracting, setIsTextExtracting] = useState(false);

  const [tempImage, setTempImage] = useState<ImageProps>();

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

  // async function testRawOCR(imageUri: string) {
  //   if (!VisionTextModule) {
  //     console.log("VisionTextModule not available");
  //     return;
  //   }

  //   VisionTextModule.recognizeText(imageUri, (result: any) => {
  //     console.log("RAW OCR RESULT ↓↓↓");
  //     setTempImage(result?.processedImageUri);

  //     const groupedLines = groupOCRIntoLines(result.ocrResults);
  //     const cleanedLines = cleanOCRLines(groupedLines);

  //     console.log("FINAL CLEANED LINES ↓↓↓");
  //     console.log(cleanedLines);

  //     // console.log(JSON.stringify(result));
  //   });
  // }

  useFocusEffect(
    useCallback(() => {
      if (!imageData?.uri) return;

      testRawOCR(imageData.uri);

      // optional cleanup
      return () => {};
    }, [imageData?.uri]),
  );

  // console.log(
  //   "isTextExtracting: ",
  //   isTextExtracting,
  //   "extractedTextOCR: ",
  //   extractedTextOCR,
  // );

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
          <View style={styles.fieldContainer}>
            <ReceiptPreviewCard
              imageData={imageData}
              setImageData={setImageData}
              setExtractedTextOCR={setExtractedTextOCR}
              setIsTextExtracting={setIsTextExtracting}
            />
          </View>

          <Image
            source={{ uri: tempImage }}
            style={{
              height: 500,
              width: 200,
            }}
          />

          <Image
            source={{ uri: imageData?.uri }}
            style={{
              height: 500,
              width: 200,
            }}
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
        </MainScreen>
      </KeyboardAwareScrollView>
    </>
  );
}
