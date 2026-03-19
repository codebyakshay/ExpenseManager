# ExpenseManager - Technical Architecture & Deep Dive

This document provides a highly technical overview of the ExpenseManager application, detailing its architecture, data flows, state management, and core algorithms. It is intended for developers, architects, and technical stakeholders.

## 1. System Architecture Overview

ExpenseManager is a React Native (0.81) application built with TypeScript. It employs an offline-first architecture, utilizing a local SQLite database as the primary source of truth, synchronized resiliently with a cloud backend via REST APIs and Amazon S3.

**Core Tech Stack:**

- **Framework:** React Native, React
- **Language:** TypeScript
- **Navigation:** React Navigation (Native Stack, Bottom Tabs)
- **State Management:** Zustand (with custom MMKV persistence)
- **Local Storage:**
  - Relational Data: `react-native-sqlite-storage`
  - Key-Value/State: `react-native-mmkv`
- **AI Engine:** Firebase AI (`@react-native-firebase/ai`) utilizing the `gemini-2.5-flash-lite` model, coupled with on-device OCR.
- **Security:** `react-native-biometrics` (Crypto keys & authentication)

---

## 2. State Management (Zustand + MMKV)

The application uses Zustand for global state management, heavily leveraging the `persist` middleware with `react-native-mmkv` for high-performance, synchronous local storage.

### 2.1 Store Architecture (`useAppStore.ts`)

The root store is a composite of four distinct slices:

1.  **`appSlice`**: Manages global UI/App state (e.g., `isGlobalLoading`, `hasCompletedOnboarding`, `autoScan` toggle, `storageUsage`).
2.  **`authSlice`**: Handles authentication status and cryptographic keys. Crucially, the `rootKey` (generated via device biometrics) is maintained here.
3.  **`transactionSlice`**: Controls synchronization constraints and triggers (e.g., `lastSyncTimestamp`, `consecutiveSyncFailures`, `dataUpdateTicket`).
4.  **`userProfileSetupSlice`**: Ephemeral state for the multi-step profile onboarding flow.

### 2.2 Persistence & Security Model

- **MMKV Adapter:** A custom storage adapter (`src/storage/storage.ts`) connects Zustand's `persist` middleware to MMKV.
- **Partialize Logic:** The persistence layer explicitly excludes highly sensitive data. Specifically, the `rootKey` (part of `authSlice`) is **omitted** from MMKV. It is only held in memory after successful biometric authentication.

---

## 3. Local Storage Layer (SQLite)

Relational data (expenses and categories) is stored in SQLite, allowing for complex queries and offline functionality.

### 3.1 Schema Design (`src/storage/schema.ts`)

- **`categories`**: `id` (INTEGER PRIMARY KEY), `name` (TEXT), `icon` (TEXT), `color_dark` (TEXT), `color_light` (TEXT).
- **`expenses`**:
  - `id` (INTEGER PRIMARY KEY AUTOINCREMENT)
  - `local_transaction_id` (TEXT UNIQUE) - UUID generated on the device.
  - `vendor` (TEXT), `amount` (REAL), `category_id` (INTEGER FOREIGN KEY)
  - `image_uri` (TEXT) - Local path to receipt image.
  - `sync_status` (TEXT) - Enum: `'pending' | 'synced' | 'failed'`.
  - `transaction_timestamp` (DATETIME).

### 3.2 Repositories Layer

Data access is abstracted into repository classes:

- **`expenseRepo.ts`**: Handles CRUD operations, pagination `LIMIT/OFFSET`, date-range filtering, and updating `sync_status`. Uses `LEFT JOIN` to fetch associated category data.
- **`categoryRepo.ts`**: Manages categories and handles initial seeding if the DB is empty.
- **`analyticsRepo.ts`**: Executes raw SQL aggregations (e.g., `SUM(amount)`) grouped by month or category for efficient chart rendering.

---

## 4. Data Synchronization Engine

The app implements a robust, fault-tolerant synchronization mechanism managed by the `useSyncTransactions` hook.

### 4.1 Sync Flow

1.  **Identification:** Local DB is queried for expenses where `sync_status = 'pending'`.
2.  **Asset Upload (S3):**
    - If a pending transaction includes a local `image_uri` (e.g., `file://.../receipts/...`), the app requests a pre-signed S3 upload URL from the backend (`uploadService.requestBatchUploadUrls`).
    - Images are uploaded to S3 via multipart form data (`uploadService.uploadFileToS3`).
    - The `image_uri` in the transaction payload is swapped from the local file path to the remote S3 URL.
3.  **Data Sync:** The finalized transaction array is POSTed to the backend `/api/transactions/sync` endpoint (`syncTransactionService.ts`).
4.  **Local Status Update:** On success, the local DB records are updated to `sync_status = 'synced'`.

### 4.2 Exponential Backoff & Retry Logic

Maintained within `transactionSlice`:

- If sync fails, `consecutiveSyncFailures` increments.
- A `nextSyncAttemptTimestamp` is calculated using an exponential formula (e.g., delay = base \* 2 ^ failures), maxing out at a predefined ceiling.
- Background tasks or UI mounts check if `Date.now() > nextSyncAttemptTimestamp` before attempting another sync to prevent server hammering.

---

## 5. Security & Authentication Flow

Authentication is inherently tied to the hardware via biometrics.

### 5.1 Biometric Key Generation

- Uses `react-native-biometrics`.
- On first login, `rnBiometrics.createKeys()` generates an RSA key pair in the Secure Enclave/Keystore.
- The public key (`rootKey`) is retrieved.

### 5.2 Device Registration & Login (`LoginScreen.tsx`)

1.  **Unlock:** User authenticates via FaceID/Fingerprint.
2.  **Key Retrieval:** The app queries the biometric prompt for the cryptographic signature. Upon success, the `rootKey` is injected into the Zustand store.
3.  **Registration:** The `useDeviceRegistration` hook checks if the device is registered with the backend. It sends the `deviceId`, `rootKey`, and a hardcoded `API_REGISTRATION_SECRET` (from `.env`) to the backend.
4.  **Navigation:** Once `rootKey` exists in the store, `RootNavigation` automatically switches from the `UnAuthenticated` stack to the `Authenticated` stack.

---

## 6. Feature Deep-Dives

### 6.1 AI Receipt Scanning Pipeline

The application allows users to extract transaction data from physical receipts using a hybrid local/cloud approach (`useReceiptAi` hook).

1.  **Image Capture:** Managed by `@dariyd/react-native-document-scanner`. Images are saved persistently to `RNFS.DocumentDirectoryPath`.
2.  **Local OCR:** A local optical character recognition utility (`runLocalOCR.ts`) extracts raw text from the image, preventing massive image payload uploads.
3.  **LLM Parsing (Firebase Gemini):**
    - The raw OCR text, along with the user's available categories (fetched via DB), are passed to the Firebase App UI SDK utilizing the `gemini-2.5-flash-lite` model.
    - The prompt instructs the LLM to return a strict JSON structure containing `vendor` (string), `amount` (number), `categoryId` (matched to the provided list), and a `confidenceScore` (0-1).
4.  **Autofill:** The extracted data automatically populates the `AddExpenseScreen` form.

### 6.2 Analytics & Data Visualization

Data aggregation is pushed down to the SQLite level for performance, rather than holding large JS arrays in memory.

- **Aggregations:** Hooks like `useMonthlySpending` call `analyticsRepo.getTotalSpendingByMonth` which uses `SUM(amount) ... GROUP BY strftime('%Y-%m', transaction_timestamp)`.
- **Trend Graphs (`useTrendData.ts`):** Calculates temporal trends (daily/weekly) dynamically based on the selected time range filter, building array structures suitable for the UI chart rendering components.

### 6.3 PDF Export Generation

- **Data Retrieval:** Fetches all transactions within a user-selected date range.
- **HTML Templating:** Uses a robust, embedded HTML/CSS string template (`src/util/pdfTemplate.ts`) that accepts injected variables (Name, Totals, Row Data).
- **PDF Conversion:** `react-native-html-to-pdf` converts the HTML string into a local PDF file.
- **Sharing:** `react-native-share` opens the native share sheet, allowing the user to save, email, or print the generated report.

---

## 7. Navigation Architecture

The app uses React Navigation with a distinct split based on authentication state, determined reactively.

```javascript
// Conceptual flow inside RootNavigation.tsx
return rootKey ? <Authenticated /> : <UnAuthenticated />;
```

- **UnAuthenticated Stack:** Handles Onboarding (flag tracked in MMKV), Profile Setup, and ends at the Biometric Login prompt.
- **Authenticated Stack:** A Native Stack wrapping a `BottomTabNavigator`. The bottom tabs contain Home, Add Transaction, Analytics, and Settings. Detail screens (Transaction Detail, Export, Edit Profile) are pushed on top of the tab navigator as standard stack screens, hiding the bottom bar.
