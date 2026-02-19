<p align="center">
  <h1 align="center">💸 ExpenseManager</h1>
  <p align="center">
    <strong>Smart Expense Tracker with OCR, AI-Powered Data Extraction & Offline-First Storage</strong>
  </p>
  <p align="center">
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#architecture">Architecture</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#project-structure">Project Structure</a>
  </p>
</p>

---

## ✨ Features

### 📸 Smart Receipt Scanning

- **On-device OCR** — Fully offline text recognition using native `VisionTextModule` (Apple Vision / ML Kit)
- **AI-powered extraction** — Firebase Vertex AI (Gemini 2.5 Flash Lite) parses OCR output into structured data: vendor name, category, and confidence score
- **Camera & gallery support** — Capture receipts or pick from photo library with image cropping

### 🔐 Security & Authentication

- **Biometric lock** — Face ID / Touch ID / Fingerprint authentication via `react-native-biometrics`
- **Secure key management** — Cryptographic key generation and storage for device-level security
- **Auth-gated navigation** — Separate authenticated and unauthenticated navigation stacks

### 💾 Offline-First Storage

- **SQLite database** — Local relational storage for transactions and categories with indexed queries
- **MMKV key-value store** — Ultra-fast persisted state for app preferences and session data
- **Schema migrations** — Forward-compatible database schema with safe `ALTER TABLE` migrations

### ☁️ Cloud Sync

- **Smart background sync** — Automatic detection and upload of pending transactions
- **S3 pre-signed URL uploads** — Batch receipt image uploads via secure, server-issued pre-signed URLs
- **Chunked processing** — Uploads processed in chunks of 5 for reliability and memory efficiency
- **Sync status tracking** — Per-transaction sync state: `pending` → `synced` / `failed`

### 📊 Analytics & Insights

- **Monthly spending overview** — Visual spending summaries with interactive charts (Gifted Charts)
- **Category breakdown** — Spending distribution across custom categories with color-coded visuals
- **Trend analysis** — Historical spending trends and patterns over time

### 📄 Export & Reports

- **PDF report generation** — Professional expense reports with templated HTML-to-PDF conversion
- **Date range filtering** — Export by custom time periods (week, month, custom range)
- **Native sharing** — Share reports via any installed app using the native share sheet

### 🎨 Polished UX

- **Light & dark themes** — Full design system with curated color palettes for both modes
- **Lottie animations** — Smooth, delightful micro-animations throughout the app
- **Haptic feedback** — Tactile responses on key interactions for a premium feel
- **Custom bottom tab bar** — Beautifully crafted navigation bar with animated transitions
- **Onboarding flow** — Multi-step first-launch experience with profile setup, currency selection, and budget configuration

---

## 🛠 Tech Stack

| Layer                | Technology                                      |
| -------------------- | ----------------------------------------------- |
| **Framework**        | React Native 0.81 (New Architecture)            |
| **Language**         | TypeScript 5.8                                  |
| **State Management** | Zustand 5 with sliced stores                    |
| **Local Database**   | SQLite (`react-native-sqlite-storage`)          |
| **Key-Value Store**  | MMKV (`react-native-mmkv`)                      |
| **AI / ML**          | Firebase Vertex AI (Gemini 2.5 Flash Lite)      |
| **OCR**              | Native Vision Module (on-device)                |
| **Navigation**       | React Navigation 7 (Native Stack + Bottom Tabs) |
| **Charts**           | `react-native-gifted-charts`                    |
| **Animations**       | React Native Reanimated 3 + Lottie              |
| **Auth**             | `react-native-biometrics`                       |
| **PDF**              | `react-native-html-to-pdf`                      |
| **Icons**            | Lucide React Native                             |
| **Networking**       | Custom API client + S3 uploads                  |
| **Code Quality**     | ESLint, Prettier, Husky, lint-staged            |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────┐
│                   App Shell                     │
│         GestureHandler → SafeArea → Bootstrap   │
└──────────────────┬──────────────────────────────┘
                   │
          ┌────────▼────────┐
          │  RootNavigation │
          │  (Auth Gate)    │
          └───┬─────────┬───┘
              │         │
    ┌─────────▼──┐  ┌───▼──────────┐
    │Unauthed    │  │ Authenticated│
    │• Onboarding│  │• BottomStack │
    │• Login     │  │  ├─ Home     │
    └────────────┘  │  ├─ Add      │
                    │  ├─ Analytics│
                    │  └─ Settings │
                    │• Profile     │
                    │• Export Data │
                    │• Tx Detail   │
                    └──────────────┘

┌──────────────────────────────────────────┐
│              Data Flow                   │
│                                          │
│  UI ──► Hooks ──► Repos ──► SQLite/MMKV  │
│           │                              │
│           ├──► Services ──► REST API     │
│           └──► Firebase AI ──► Gemini    │
└──────────────────────────────────────────┘
```

### State Management (Zustand Slices)

| Slice                   | Responsibility                                  |
| ----------------------- | ----------------------------------------------- |
| `appSlice`              | Theme, root key, last sync timestamp            |
| `authSlice`             | Authentication state                            |
| `transactionSlice`      | Pending transactions, refresh triggers          |
| `userProfileSetupSlice` | Onboarding data: name, currency, budget, gender |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **Yarn** or npm
- **Ruby** ≥ 2.6 (for CocoaPods)
- **Xcode** 15+ (iOS)
- **Android Studio** with SDK 34+ (Android)
- Firebase project with Vertex AI enabled

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/codebyakshay/ExpenseManager.git
cd ExpenseManager

# 2. Install dependencies
yarn install

# 3. Install iOS pods
cd ios && pod install && cd ..
# or
yarn pods

# 4. Set up environment variables
cp .env.example .env
# Add your API_URL to .env
```

### Running the App

```bash
# Start Metro bundler
yarn start

# Run on iOS
yarn ios

# Run on Android
yarn android
```

---

## 📁 Project Structure

```
src/
├── App.tsx                    # Root component — bootstrap, DB init, key setup
├── navigation/                # Navigation configuration
│   ├── RootNavigation.tsx     # Auth-gated root navigator
│   ├── Authenticated.tsx      # Stack: Main tabs + detail screens
│   ├── UnAuthenticated.tsx    # Stack: Onboarding + Login
│   └── BottomStack.tsx        # Tab navigator: Home, Add, Analytics, Settings
│
├── screen/                    # Screen-level components
│   ├── HomeScreen/            # Transaction feed + monthly summary
│   ├── AddExpenseScreen/      # Receipt capture + AI extraction form
│   ├── AnalyticScreen/        # Charts and spending insights
│   ├── SettingScreen/         # App preferences and account management
│   ├── LoginScreen/           # Biometric authentication
│   ├── OnboardingScreen/      # First-launch setup wizard
│   └── STACKS/                # Push-navigated detail screens
│       ├── TransactionDetailScreen/
│       ├── ProfileScreen/
│       └── ExportDataScreen/
│
├── component/                 # Reusable UI components (~50 components)
│   ├── AnalyticScreenComponents/   # Charts, summaries, trend cards
│   ├── NewExpenseScreenComponents/ # Receipt form, camera, category picker
│   ├── TransactionList/            # Transaction cards, grouped lists
│   ├── CustomBottomTab/            # Animated tab bar
│   └── ...                         # Buttons, loaders, cards, switches, etc.
│
├── hook/                      # Custom React hooks
│   ├── useReceiptAi.ts        # Firebase Vertex AI receipt parsing
│   ├── useReceiptProcessor.ts # OCR + AI pipeline orchestration
│   ├── useSyncTransactions.ts # Cloud sync with S3 upload
│   ├── useBackgroundTransactionSync.ts
│   ├── useMonthlySpending.ts  # Spending aggregations
│   ├── useCategoryAnalytics.ts
│   ├── useTrendData.ts        # Historical trend calculations
│   ├── useGeneratePdf.ts      # PDF report generation
│   ├── useExportData.ts       # Export workflow orchestration
│   ├── useImagePicker.ts      # Camera/gallery image selection
│   ├── useSecureKey.ts        # Biometric key management
│   └── ...
│
├── store/                     # Zustand state management
│   ├── useAppStore.ts         # Combined store with all slices
│   ├── storage.ts             # MMKV persistence adapter
│   └── slice/                 # Individual state slices
│
├── storage/                   # Data access layer
│   ├── schema.ts              # SQLite schema + migrations
│   ├── database.ts            # DB connection manager
│   ├── expenseRepo.ts         # Transaction CRUD operations
│   ├── categoryRepo.ts        # Category management + seeding
│   ├── analyticsRepo.ts       # Aggregation queries
│   └── mmkv.ts                # MMKV instance
│
├── services/                  # API & external services
│   ├── apiClient.ts           # HTTP client configuration
│   ├── syncTransactionService.ts  # Transaction sync API
│   ├── uploadService.ts       # S3 pre-signed URL + upload
│   ├── deviceService.ts       # Device registration
│   └── categoriesService.ts   # Remote category sync
│
├── ocr/                       # On-device OCR
│   └── runLocalOCR.ts         # Native Vision text recognition
│
├── security/                  # Authentication & cryptography
│   ├── biometrics.ts          # Biometric module singleton
│   └── crypto.ts              # Cryptographic utilities
│
├── firebase/                  # Firebase setup
│   └── initFirebase.ts        # Firebase app initialization
│
├── types/                     # TypeScript type definitions
├── constant/                  # Design tokens: colors, fonts, responsive
├── util/                      # Utility functions
│   ├── pdfTemplate.ts         # HTML template for PDF reports
│   ├── groupOCRIntoLines.ts   # OCR text post-processing
│   ├── transactionGrouping.ts # Date-based grouping logic
│   ├── chartMappers.ts        # Data → chart format mappers
│   ├── date.ts                # Date formatting & range utilities
│   └── ...
└── assets/
    ├── images/                # Static image assets
    └── lottie/                # Lottie animation files
```

---

## 🔑 Key Workflows

### Receipt → Transaction Pipeline

```
📸 Capture/Pick Image
       │
       ▼
🔍 On-Device OCR (VisionTextModule)
       │
       ▼
🧹 Clean & group OCR lines
       │
       ▼
🤖 Firebase Vertex AI (Gemini 2.5 Flash Lite)
   Extracts: vendor, category, confidence
       │
       ▼
✏️ Pre-filled form for user review
       │
       ▼
💾 Save to SQLite (sync_status: 'pending')
       │
       ▼
☁️ Background sync → S3 upload → API sync
```

### Cloud Sync Pipeline

```
📋 Detect pending transactions
       │
       ▼
📁 Collect local receipt images
       │
       ▼
🔗 Request batch pre-signed URLs from backend
       │
       ▼
⬆️ Upload images to S3 (chunks of 5)
       │
       ▼
📡 Sync transaction metadata to API
       │
       ▼
✅ Mark as 'synced' in local SQLite
```

---

## 📜 Scripts

| Command        | Description                     |
| -------------- | ------------------------------- |
| `yarn start`   | Start Metro dev server          |
| `yarn ios`     | Build & run on iOS simulator    |
| `yarn android` | Build & run on Android emulator |
| `yarn lint`    | Run ESLint                      |
| `yarn test`    | Run Jest test suite             |
| `yarn pods`    | Install iOS CocoaPods           |

---

## 📝 License

This project is private and proprietary.

---

<p align="center">
  Built with ❤️ using React Native & Codebyakshay
</p>
