# ExpenseManager — Project Details

> A full-featured, production-ready mobile expense tracking application built with React Native. Runs natively on **both iOS and Android** from a single codebase.

---

## What Is This App?

ExpenseManager is a personal finance app that helps users track their daily expenses, scan receipts using AI, view analytics and spending trends, sync data to the cloud, and export professional reports — all secured behind biometric authentication (Face ID / Fingerprint).

Think of it as a beautifully designed, privacy-first expense tracker with cloud backup, AI-powered receipt scanning, and detailed spending insights.

---

## The Complete User Journey

### 1. First Launch — Onboarding

When a user opens the app for the very first time, they are greeted with a polished onboarding experience:

- **Welcome Screens** — A series of swipeable cards that introduce what the app does and its key features. Animated page indicators guide the user through.
- **Profile Setup (4-Step Wizard):**
  - **Step 1 — Personal Info:** User enters their name and selects a profile picture.
  - **Step 2 — Preferences:** User picks their preferred currency (supports multiple currencies with symbols, e.g. USD $, INR ₹, EUR €).
  - **Step 3 — Budget:** User sets a monthly budget goal using quick-select chips or custom input.
  - **Step 4 — Success:** Confirmation screen with animations — setup is complete!

The app remembers onboarding progress, so if the user closes the app mid-setup, they resume right where they left off.

### 2. Login — Biometric Authentication

After onboarding, the app locks behind biometric security:

- **Face ID** on iPhones
- **Fingerprint** on Android devices
- A ripple animation plays around the biometric icon for a premium unlock experience
- On first login, the device is **automatically registered** with the cloud backend (device ID, platform, app version), and default expense categories are seeded to the server

No email. No password. Just biometrics — fast, secure, and private.

### 3. Home Screen — Your Financial Dashboard

Once unlocked, the user lands on the Home screen:

- **Total Spending This Month** — A large, prominent card showing how much has been spent this month, with a comparison to the previous month (up/down indicator)
- **Month Filter** — A horizontal scrollable row of month chips; tap any month to instantly switch the view
- **Transaction List** — A paginated, scrollable list of all expenses for the selected month, grouped by date. Each item shows the vendor name, amount, category icon + color, and timestamp. Tapping any transaction opens a detailed view.
- **Background Sync** — While the user browses, the app quietly syncs any unsynced transactions to the cloud in the background

### 4. Add Expense — Smart Expense Entry

The "Add" tab is where users log new expenses. It supports two input methods:

#### Manual Entry

- **Vendor Name** — Who you paid (text input)
- **Amount** — How much (numeric input with currency symbol)
- **Date & Time** — When the expense happened (date/time picker, defaults to now)
- **Category** — Pick from pre-loaded categories (each with a unique icon and color)
- **Notes** — Optional notes for extra context
- **Receipt Photo** — Attach a photo from Camera or Gallery

#### AI-Powered Receipt Scanning

This is where it gets smart:

1. User takes a photo of a receipt or selects one from gallery
2. The app runs **on-device OCR** (document scanner) to extract text from the receipt image
3. The extracted text is sent to **Google's Gemini 2.5 Flash AI** (via Firebase AI) which:
   - Identifies the **vendor name** from the receipt
   - Matches it to the most relevant **expense category** from the user's list
   - Returns a **confidence score** for the match
4. The form auto-fills with the vendor name and selected category — user just confirms and saves

There's a toggle in Settings to enable/disable this auto-scan feature.

### 5. Transaction Detail Screen

Tapping any transaction in the list opens a detailed view:

- Full receipt image (if attached) — tappable for full-screen image viewing
- Vendor name, amount, date/time, category (with colored badge), and notes
- Edit and Delete options in the header
- Category color is used as an accent throughout the detail view

### 6. Analytics Screen — Visual Spending Insights

The Analytics tab provides two key visualizations:

- **Spending Trend Graph** — A line chart showing spending over time for the selected month, with daily or weekly time range toggle. Includes a trend header showing the overall direction (spending going up or down)
- **Category Breakdown Chart** — A pie/donut chart showing how expenses are distributed across categories. Below it, a ranked list of top spending categories with progress bars showing each category's share of total spending

Users can switch between months using the month selector at the top.

### 7. Settings Screen — Full Control

The Settings screen is organized into clear sections:

#### Profile

- Profile picture (tappable to navigate to profile editing)
- Full name and gender editing on the Profile screen

#### Storage

- A visual storage card showing how much cloud storage is used vs. available
- Broken down by data type (receipts, transaction data, etc.)
- Pull-to-refresh to get latest storage status from the server

#### Sync & Cloud

- **Sync Status** — Shows "Synced", "Never", or relative time (e.g. "2 min ago") with a green/red dot indicator
- **Wi-Fi Only Sync** — Toggle to only sync when connected to Wi-Fi (saves mobile data)
- **Force Cloud Sync** — Manually trigger a sync of all pending transactions

#### Intelligence

- **Auto-Scan Receipt** — Toggle the AI receipt scanning feature on/off
- **Default Currency** — Shows the selected currency (set during onboarding)

#### Data Management

- **Export Data** — Navigate to the Export screen (supports PDF, CSV, XLSX formats)
- **Share to Accountant** — Share exported data directly

#### Reset & Erase

- **Wipe All Data** — Nuclear option to delete everything

### 8. Export Data Screen

A dedicated screen for exporting financial reports:

- **Date Range Selection** — Choose from preset ranges (This Month, Last Month, Last 3 Months, This Year, etc.)
- **Export Format** — Choose between:
  - **PDF** — Generates a beautifully formatted, detailed expense report with a professional template (tables, summaries, category breakdowns)
  - **CSV** — Raw data export
  - **XLSX** — Spreadsheet format
- After generating, the native Share sheet opens so the user can save, email, AirDrop, or share the file anywhere

---

## How the Data Flows (Front to Back)

### On the Device (Local)

| Layer               | What It Does                                                                                                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **SQLite Database** | Stores all expenses and categories locally. Two tables: `categories` (name, icon, color) and `expenses` (vendor, amount, image, notes, category, sync status, timestamps). Indexed for fast queries.                                       |
| **MMKV Storage**    | Ultra-fast key-value store for user preferences, onboarding flags, device registration status, and persisted Zustand state.                                                                                                                |
| **Zustand Store**   | Central state management with 4 slices — Auth (biometric keys), App (settings, sync timestamps), User Profile Setup (name, currency, budget, gender, profile picture), and Transactions. Persisted to MMKV so state survives app restarts. |

### On the Cloud (Backend)

| Layer                   | What It Does                                                                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **REST API**            | Backend server at `api.codebyakshay.com` handling device registration, transaction sync, category management, file uploads, and storage status.                                                   |
| **Device Registration** | First-time login registers the device with a unique ID and cryptographic root key. Secured with a registration secret.                                                                            |
| **Transaction Sync**    | Pending transactions are synced to the backend in batches. Each transaction's sync status is tracked (`pending` → `synced` / `failed`).                                                           |
| **S3 File Storage**     | Receipt images are uploaded to Amazon S3 using pre-signed URLs. The app requests batch upload URLs from the backend, uploads directly to S3, then sends the cloud URLs with the transaction data. |
| **Storage Monitoring**  | Backend tracks how much storage each device is using and enforces limits.                                                                                                                         |

### The Sync Pipeline

```
1. User saves expense (stored locally as "pending")
         ↓
2. Background sync detects pending transactions
         ↓
3. For each receipt image:
   a. App requests a pre-signed S3 upload URL from backend
   b. App uploads the image directly to S3
   c. Gets back the cloud URL
         ↓
4. All transactions (with cloud image URLs) are sent to backend in one batch
         ↓
5. Backend confirms which transactions synced successfully
         ↓
6. App marks those as "synced" in local database
```

---

## Tech Stack Summary

| Area                 | Technology                                                      |
| -------------------- | --------------------------------------------------------------- |
| **Framework**        | React Native 0.81 (latest)                                      |
| **Language**         | TypeScript                                                      |
| **State Management** | Zustand (with MMKV persistence)                                 |
| **Local Database**   | SQLite (react-native-sqlite-storage)                            |
| **Navigation**       | React Navigation 7 (Native Stack + Bottom Tabs)                 |
| **AI / OCR**         | Firebase AI SDK (Gemini 2.5 Flash) + On-device document scanner |
| **Authentication**   | Biometric (Face ID / Fingerprint) via react-native-biometrics   |
| **Cloud Storage**    | Amazon S3 (pre-signed URL uploads)                              |
| **Charts**           | react-native-gifted-charts                                      |
| **Animations**       | Lottie + React Native Reanimated                                |
| **PDF Generation**   | react-native-html-to-pdf (with custom HTML template)            |
| **File Sharing**     | react-native-share                                              |
| **Icons**            | Lucide React Native                                             |
| **Haptics**          | react-native-haptic-feedback                                    |
| **Keyboard**         | react-native-keyboard-controller                                |
| **Networking**       | Fetch API with auth wrapper                                     |
| **Code Quality**     | ESLint + Prettier + Husky (pre-commit hooks)                    |

---

## What's Included in the Project

- ✅ Complete React Native source code (iOS + Android)
- ✅ 22+ reusable UI components
- ✅ 18 custom React hooks
- ✅ Full SQLite database layer with migrations
- ✅ Cloud sync infrastructure (S3 + REST API integration)
- ✅ AI receipt scanning integration (Firebase Gemini)
- ✅ Biometric authentication system
- ✅ PDF export with professional HTML template (~116KB template)
- ✅ Dark mode + Light mode support throughout
- ✅ Responsive design utilities
- ✅ 4-step onboarding wizard
- ✅ Analytics dashboard with charts
- ✅ Pre-commit hooks (ESLint + Prettier)
- ✅ Patch files for dependency fixes
- ✅ iOS and Android native configurations

---

## Key Highlights for Buyers

1. **Production-Ready** — This is not a tutorial project. It has real cloud sync, real AI integration, real biometric security, and handles edge cases (offline mode, sync failures, image upload retries).

2. **Modern Stack** — Built on React Native 0.81 with TypeScript, the latest navigation libraries, and modern state management (Zustand over Redux).

3. **AI-Powered** — The Gemini AI receipt scanning is a standout feature that sets this apart from basic expense trackers.

4. **Privacy-First** — No email/password auth. Biometric-only access with cryptographic key generation. Data stays on device unless the user explicitly syncs.

5. **Beautiful UI** — Custom bottom tab bar, Lottie animations, haptic feedback, dark/light theme support, responsive scaling, and polished visual design throughout.

6. **Scalable Architecture** — Clean separation of concerns with hooks, services, repositories, and store slices. Easy to extend with new features.

---

_Built by codebyakshay_
