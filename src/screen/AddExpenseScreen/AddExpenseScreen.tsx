import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import MainScreen from "../../component/MainScreen/MainScreen";
import ReceiptPreviewCard from "../../component/NewExpenseScreenComponents/ReceiptPreviewCard/ReceiptPreviewCard";
import AmountInputCard from "../../component/NewExpenseScreenComponents/AmountInputCard/AmountInputCard";
import VendorInput from "../../component/NewExpenseScreenComponents/VendorInput/VendorInput";
import DateTimeRow from "../../component/NewExpenseScreenComponents/DateTimeRow/DateTimeRow";
import CategorySelector from "../../component/NewExpenseScreenComponents/CategorySelector/CategorySelector";
import NotesInput from "../../component/NewExpenseScreenComponents/NotesInput/NotesInput";

// const categoryData = [
//   {
//     categoryName: "Housing",
//     iconName: "HouseHeart",
//     iconColor: "#FFC0CB",
//   },
//   {
//     categoryName: "Utilities & Bills",
//     iconName: "ReceiptText",
//     iconColor: "#F7E7CE",
//   },
//   {
//     categoryName: "Transportation",
//     iconName: "BusFront",
//     iconColor: "#008000",
//   },
//   {
//     categoryName: "Food & Groceries",
//     iconName: "UtensilsCrossed",
//     iconColor: "#e3e3e3ff",
//   },
//   { categoryName: "Insurance", iconName: "HeartPlus", iconColor: "#F1B42F" },
//   {
//     categoryName: "Healthcare & Medical",
//     iconName: "Ambulance",
//     iconColor: "#A52A2A",
//   },
//   {
//     categoryName: "Household Supplies",
//     iconName: "SprayCan",
//     iconColor: "#FFBF00",
//   },
//   {
//     categoryName: "Personal & Clothing",
//     iconName: "Shirt",
//     iconColor: "#B284BE",
//   },
//   {
//     categoryName: "Subscriptions & Memberships",
//     iconName: "CreditCard",
//     iconColor: "#F0F8FF",
//   },
//   {
//     categoryName: "Education & Childcare",
//     iconName: "BookText",
//     iconColor: "#007FFF",
//   },
//   {
//     categoryName: "Entertainment & Recreation",
//     iconName: "Projector",
//     iconColor: "#3D0C02",
//   },
//   { categoryName: "Pets", iconName: "PawPrint", iconColor: "#F0FFF0" },

//   { categoryName: "Gifts & Donations", iconName: "Gift", iconColor: "#9AB973" },
//   { categoryName: "Miscellaneous", iconName: "Snail", iconColor: "#5B3256" },
// ];

export default function AddExpenseScreen() {
  const [amountSpent, setAmountSpent] = useState<string | null>("");
  const [vendorName, setVendorName] = useState<string | null>("");

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  return (
    <MainScreen>
      <View>
        <ReceiptPreviewCard />
      </View>

      <View>
        <AmountInputCard
          label={"Amount"}
          placeholder="Amount spent"
          amountSpent={amountSpent}
          setAmountSpent={setAmountSpent}
        />
      </View>

      <View>
        <VendorInput
          label="Vendor"
          placeholder="Vendor name"
          vendorName={vendorName}
          setVendorName={setVendorName}
        />
      </View>

      <View>
        <DateTimeRow
          date={date}
          setDate={setDate}
          time={time}
          setTime={setTime}
        />
      </View>

      {/* 
     


      <View>
        <CategorySelector />
      </View>

      <View>
        <NotesInput />
      </View> */}
    </MainScreen>
  );
}

const styles = StyleSheet.create({});
