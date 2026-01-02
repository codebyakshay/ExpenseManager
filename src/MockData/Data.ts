export const transactions = [
  // ===== TODAY =====
  {
    transactionName: "Starbucks",
    transactionTime: "09:30 AM",
    transactionCategory: "Food & Drink",
    transactionAmount: 5.4,
    transactionSyncStatus: "synced",
    transactionDateAndTime: Date.now() - 1000 * 60 * 30, // 30 min ago
  },
  {
    transactionName: "Uber Ride",
    transactionTime: "11:10 AM",
    transactionCategory: "Transport",
    transactionAmount: 12.8,
    transactionSyncStatus: "synced",
    transactionDateAndTime: Date.now() - 1000 * 60 * 90,
  },

  // ===== YESTERDAY =====
  {
    transactionName: "Burger Singh",
    transactionTime: "08:45 PM",
    transactionCategory: "Food & Drink",
    transactionAmount: 8.2,
    transactionSyncStatus: "pending",
    transactionDateAndTime: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    transactionName: "Groceries",
    transactionTime: "06:20 PM",
    transactionCategory: "Shopping",
    transactionAmount: 24.5,
    transactionSyncStatus: "synced",
    transactionDateAndTime: Date.now() - 1000 * 60 * 60 * 24 + 10000,
  },

  // ===== 2 DAYS AGO =====
  {
    transactionName: "Netflix",
    transactionTime: "10:00 AM",
    transactionCategory: "Subscription",
    transactionAmount: 4.99,
    transactionSyncStatus: "synced",
    transactionDateAndTime: Date.now() - 1000 * 60 * 60 * 48,
  },
  {
    transactionName: "Coffee",
    transactionTime: "01:15 PM",
    transactionCategory: "Food & Drink",
    transactionAmount: 3.2,
    transactionSyncStatus: "synced",
    transactionDateAndTime: Date.now() - 1000 * 60 * 60 * 48 + 20000,
  },

  // ===== 3 DAYS AGO =====
  {
    transactionName: "Amazon Order",
    transactionTime: "04:40 PM",
    transactionCategory: "Shopping",
    transactionAmount: 39.9,
    transactionSyncStatus: "failed",
    transactionDateAndTime: Date.now() - 1000 * 60 * 60 * 72,
  },
  {
    transactionName: "Bus Ticket",
    transactionTime: "09:10 AM",
    transactionCategory: "Transport",
    transactionAmount: 1.8,
    transactionSyncStatus: "synced",
    transactionDateAndTime: Date.now() - 1000 * 60 * 60 * 72 + 15000,
  },

  // ===== 4 DAYS AGO =====
  {
    transactionName: "Pizza",
    transactionTime: "07:30 PM",
    transactionCategory: "Food & Drink",
    transactionAmount: 11.5,
    transactionSyncStatus: "pending",
    transactionDateAndTime: Date.now() - 1000 * 60 * 60 * 96,
  },
  {
    transactionName: "Pharmacy",
    transactionTime: "03:20 PM",
    transactionCategory: "Health",
    transactionAmount: 6.75,
    transactionSyncStatus: "synced",
    transactionDateAndTime: Date.now() - 1000 * 60 * 60 * 96 + 10000,
  },
];
