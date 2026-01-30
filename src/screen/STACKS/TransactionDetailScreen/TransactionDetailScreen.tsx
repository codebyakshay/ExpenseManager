import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import MainScreen from "../../../component/MainScreen/MainScreen";
import { useTransactionDetail } from "../../../hook/useTransactionDetail";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";
import {
  ChevronLeft,
  HeartIcon,
  NotepadText,
  SearchCode,
} from "lucide-react-native";
import { color } from "../../../constant/COLOR";
import { useNavigation } from "@react-navigation/native";
import { HeaderStyles, styles } from "./TransactionDetailScreen.styles";

import OptionsMenu from "react-native-options-menu";
import ImageView from "react-native-image-viewing";
import {
  CATEGORY_ICONS,
  CategoryIconName,
} from "../../../constant/CATEGORYICONS";
import { useAppStore } from "../../../store/useAppStore";
import { formatDetailedTimestamp } from "../../../util/formatTime";
import { hexToRgbaFromPercent } from "../../../util/color";
import TransactionDetailItemContainer from "../../../component/TransactionDetailItemContainer/TransactionDetailItemContainer";

interface TransactionDetailHeaderContollerPropType {
  headerTitle: string | undefined;
  isDark: boolean;

  onDelete: () => void;
  onEdit: () => void;
}

interface TransactionDetailScreenPropType {
  navigation: any;
  route: any;
}

export default function TransactionDetailScreen({
  navigation,
  route,
}: TransactionDetailScreenPropType) {
  const transactionId = route.params.transactionId;

  // 1. Guard Redirect: Run this first before anything else
  useEffect(() => {
    if (transactionId === undefined || transactionId === null) {
      navigation.goBack();
    }
  }, [transactionId, navigation]);

  // 2. State & Hooks
  const isDark = useColorScheme() === "dark";
  const theme = isDark ? color.dark : color.light;
  const [visible, setIsVisible] = useState(false);
  const currencyData = useAppStore((state) => state.currencyData);
  const { transaction, error, isLoading } = useTransactionDetail(transactionId);

  // 3. Loading/Error Gates
  if (isLoading) {
    return (
      <MainScreen>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color={theme.PrimaryBlueAccent} />
        </View>
      </MainScreen>
    );
  }

  if (error || !transaction) {
    return (
      <MainScreen>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ color: theme.PrimaryText }}>
            Transaction not found
          </Text>
        </View>
      </MainScreen>
    );
  }

  const categoryColor = isDark
    ? transaction.category_color
    : transaction.category_color_light;

  const iconName = transaction.category_icon_name as CategoryIconName;

  const Icon = CATEGORY_ICONS[iconName] || CATEGORY_ICONS.ReceiptText;

  function handleOnEdit() {
    console.log("edit clicked");
  }
  function handleOnDelete() {
    console.log("delete clicked");
  }

  const { date, time } = formatDetailedTimestamp(
    transaction.transaction_timestamp,
  );
  console.log(transaction?.image_uri);

  return (
    <>
      <ImageView
        images={[{ uri: transaction?.image_uri as string }]}
        imageIndex={0}
        visible={visible}
        onRequestClose={() => setIsVisible(false)}
      />

      <MainScreen>
        <View style={{ flex: 1 }}>
          <View style={{ position: "absolute", zIndex: 1 }}>
            <TransactionDetailHeaderContoller
              onDelete={handleOnDelete}
              onEdit={handleOnEdit}
              headerTitle={transaction?.vendor_name}
              isDark={isDark}
            />
          </View>

          <ScrollView
            contentContainerStyle={[styles.contentContainerStyle, { flex: 1 }]}
            style={{}}
          >
            {transaction?.image_uri != null && (
              <View style={styles.imageContainer}>
                <View>
                  <Image
                    source={{ uri: transaction?.image_uri as string }}
                    style={{
                      height: hp * 0.3,
                      width: "100%",
                      borderRadius: sp * 3,
                    }}
                  />
                  <TouchableOpacity
                    onPress={() => setIsVisible((prev) => !prev)}
                    style={[
                      styles.megnifingContainer,
                      {
                        backgroundColor: hexToRgbaFromPercent(
                          theme.CardSurface,
                          80,
                        ),
                      },
                    ]}
                  >
                    <SearchCode />
                  </TouchableOpacity>
                </View>
              </View>
            )}
            <View
              style={[
                styles.bottomSheet,
                {
                  backgroundColor: theme.CardSurface,
                  borderColor: theme.BorderSubtle,

                  height: transaction?.image_uri != null ? hp * 0.58 : "100%",
                },
              ]}
            >
              <View
                style={[
                  styles.bottomSheetDash,
                  { backgroundColor: theme.PrimaryBackground },
                ]}
              />

              <View style={[styles.topContainer]}>
                <View style={{ gap: 5 }}>
                  <View
                    style={[
                      styles.categoryContainer,
                      {
                        backgroundColor: hexToRgbaFromPercent(
                          categoryColor as string,
                          30,
                        ),
                        borderColor: hexToRgbaFromPercent(
                          categoryColor as string,
                          80,
                        ),
                      },
                    ]}
                  >
                    <Icon color={theme.PrimaryText} size={fs * 22} />
                  </View>

                  <View style={styles.vendorNameContainer}>
                    <Text
                      style={[
                        styles.vendorNameTextStyle,
                        { color: theme.SecondaryText },
                      ]}
                    >
                      {transaction?.vendor_name}
                    </Text>
                  </View>

                  <View style={styles.totalAmountContainer}>
                    <Text
                      style={[
                        styles.totalAmountTextStyle,
                        { color: theme.PrimaryBlueAccent },
                      ]}
                    >
                      {currencyData?.currencySymb}
                      {transaction?.amount}
                    </Text>
                  </View>

                  <View style={styles.dateAndTimeContainer}>
                    <Text
                      style={[
                        styles.dateAndTimeStringStyle,
                        { color: theme.TertiaryText },
                      ]}
                    >
                      {date}
                    </Text>
                    <View style={styles.dot} />
                    <Text
                      style={[
                        styles.dateAndTimeStringStyle,
                        { color: theme.TertiaryText },
                      ]}
                    >
                      {time}
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    styles.bottomSheetDivider,
                    { backgroundColor: theme.TertiaryBackground },
                  ]}
                />

                <View style={styles.bottomContainer}>
                  <View style={{ gap: 10 }}>
                    <TransactionDetailItemContainer
                      containerTitle="CATEGORY"
                      containerText={transaction.category_name}
                      width={"50%"}
                      isCategory={true}
                      leftIcon={
                        <Icon size={fs * 12} color={theme.IconPrimary} />
                      }
                    />

                    {!transaction.image_uri === null ||
                      (!transaction.image_uri === undefined && (
                        <TransactionDetailItemContainer
                          containerTitle="NOTE"
                          containerText={transaction?.note}
                          width={"100%"}
                          isCategory={false}
                          leftIcon={
                            <NotepadText size={fs * 12} color={theme.Warning} />
                          }
                        />
                      ))}
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </MainScreen>
    </>
  );
}

function TransactionDetailHeaderContoller({
  headerTitle,
  isDark,
  onDelete,
  onEdit,
}: TransactionDetailHeaderContollerPropType) {
  const navigation = useNavigation();
  const theme = isDark ? color.dark : color.light;

  const handleOnBackPress = useCallback(() => {
    if (navigation.canGoBack()) navigation.goBack();
  }, [navigation]);

  return (
    <>
      <View style={HeaderStyles.headerContainer}>
        <View style={HeaderStyles.leftSection}>
          <TouchableOpacity
            onPress={handleOnBackPress}
            style={[
              HeaderStyles.leftIconContainer,
              {
                backgroundColor: hexToRgbaFromPercent(theme.CardSurface, 70),
              },
            ]}
          >
            <ChevronLeft color={theme.IconPrimary} size={fs * 26} />
          </TouchableOpacity>

          <Text
            style={[
              HeaderStyles.headerTextStyle,
              { color: theme.TertiaryText },
            ]}
          >
            {headerTitle}
          </Text>
        </View>

        <View style={HeaderStyles.rightSection}>
          <OptionsMenu
            customButton={
              <View
                style={[
                  HeaderStyles.editBtnContainer,
                  {
                    backgroundColor: hexToRgbaFromPercent(
                      theme.CardSurface,
                      50,
                    ),
                  },
                ]}
              >
                <View style={styles.dot} />
                <View style={styles.dot} />
                <View style={styles.dot} />
              </View>
            }
            destructiveIndex={1}
            options={["Edit", "Delete", "Cancel"]}
            actions={[() => onEdit(), () => onDelete(), () => {}]}
          />
        </View>
      </View>
    </>
  );
}
