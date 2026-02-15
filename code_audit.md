# ExpenseManager — Deep Code Audit

> **Scope**: Line-by-line analysis of every file in `/src`. Covers anti-patterns, optimization issues, and improvement suggestions across all layers.

---

## 🔴 Critical Issues

### 1. Database Connection Opened on Every Operation

**Files**: [database.ts](file:///Users/razerak/Desktop/ExpenseManager/src/storage/database.ts), [expenseRepo.ts](file:///Users/razerak/Desktop/ExpenseManager/src/storage/expenseRepo.ts), [categoryRepo.ts](file:///Users/razerak/Desktop/ExpenseManager/src/storage/categoryRepo.ts), [analyticsRepo.ts](file:///Users/razerak/Desktop/ExpenseManager/src/storage/analyticsRepo.ts)

Every single database function calls `await openDatabase()`, which calls `SQLite.openDatabase()` each time. This creates a **new connection** on every query — INSERT, SELECT, UPDATE — all of them.

```typescript
// ❌ Current: Opens a new connection every call
export async function addExpense(payload) {
  const db = await openDatabase(); // new connection!
  await db.executeSql(...);
}
```

```typescript
// ✅ Fix: Singleton connection pattern
let dbInstance: SQLiteDatabase | null = null;

export async function openDatabase() {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabase({
      name: DB_NAME,
      location: DB_LOCATION,
    });
  }
  return dbInstance;
}
```

**Impact**: Every transaction query, analytics query, and sync operation pays the cost of a fresh connection. On a busy sync with 50 transactions, that's 50+ unnecessary connection setups.

---

### 2. Stale Closure Bug in `useSyncTransactions`

**File**: [useSyncTransactions.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useSyncTransactions.ts#L22-L149)

```typescript
const sync = useCallback(
  async (pendingTransactions) => {
    if (isSyncing || ...) return; // ❌ isSyncing is stale!
    setIsSyncing(true);
    ...
  },
  [isSyncing], // captures the value at callback creation time
);
```

`isSyncing` is a state variable used inside `useCallback` with `[isSyncing]` as a dependency. When `isSyncing` changes, the callback is **recreated**, but the previous invocation of `sync` still references the old value. This means:

- **Race condition**: Two rapid calls to `sync` could both see `isSyncing = false` and proceed simultaneously.

```typescript
// ✅ Fix: Use a ref for the guard
const isSyncingRef = useRef(false);

const sync = useCallback(async (...) => {
  if (isSyncingRef.current) return;
  isSyncingRef.current = true;
  try { ... } finally { isSyncingRef.current = false; }
}, []); // ← stable, no stale closure
```

---

### 3. Hardcoded Registration Secret in Source Code

**File**: [deviceService.ts](file:///Users/razerak/Desktop/ExpenseManager/src/services/deviceService.ts#L27)

```typescript
headers: {
  "x-registration-secret": "expense-secret-2026", // ❌ Leaked secret
},
```

This secret is visible in the compiled JS bundle and in the Git history. Anyone who decompiles the app can register arbitrary devices.

> [!CAUTION]
> Move to an environment variable via `@env` or use a more secure registration flow (e.g., Firebase Auth token exchange).

---

### 4. Hardcoded App Version in `useDeviceRegistration`

**File**: [useDeviceRegistration.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useDeviceRegistration.ts#L27)

```typescript
appVersion: "1.0.0", // ❌ Never updates
```

You already have `syncAppVersion` using `DeviceInfo.getVersion()`, but this hook ignores it. The backend always sees `"1.0.0"`.

```typescript
// ✅ Fix:
import DeviceInfo from 'react-native-device-info';
appVersion: DeviceInfo.getVersion(),
```

---

## 🟠 Anti-Patterns

### 5. No Year Filtering in Month-Based SQL Queries

**Files**: [expenseRepo.ts](file:///Users/razerak/Desktop/ExpenseManager/src/storage/expenseRepo.ts#L195), [analyticsRepo.ts](file:///Users/razerak/Desktop/ExpenseManager/src/storage/analyticsRepo.ts#L12)

```sql
WHERE strftime('%m', transaction_timestamp / 1000, 'unixepoch') = ?
```

This matches the month across **all years**. If the user has data from January 2025 and January 2026, both will be combined into one view. Add a year filter:

```sql
WHERE strftime('%Y-%m', transaction_timestamp / 1000, 'unixepoch') = ?
-- Pass: "2026-02"
```

---

### 6. Duplicated SQL Column Lists

**File**: [expenseRepo.ts](file:///Users/razerak/Desktop/ExpenseManager/src/storage/expenseRepo.ts)

The same `SELECT e.id, e.local_transaction_id, e.vendor_name, ...` block is duplicated across 5 functions: `getExpenses`, `getExpensesByMonthOnly`, `getExpensesByDateRange`, `getExpenseById`, and `getPendingExpenses`. If you add a column, you must update all 5.

```typescript
// ✅ Fix: Extract a shared constant
const EXPENSE_SELECT = `
  SELECT e.id, e.local_transaction_id, e.vendor_name, e.amount,
  e.image_uri, e.note, e.transaction_timestamp, e.created_at,
  e.sync_status, c.id AS category_id, c.category_name,
  c.category_icon_name, c.category_color, c.category_color_light
  FROM expenses e
  JOIN categories c ON e.category_id = c.id
`;
```

---

### 7. Duplicated `formatTransactionDate` Function

**Files**: [date.ts](file:///Users/razerak/Desktop/ExpenseManager/src/util/date.ts#L20) and [transactionGrouping.ts](file:///Users/razerak/Desktop/ExpenseManager/src/util/transactionGrouping.ts#L8)

Two nearly identical implementations of the same function exist. One returns `"12 March"`, the other `"12 Mar"`. Pick one and delete the other.

---

### 8. `useInternetCheck` — Not Actually a Hook

**File**: [useInternetCheck.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useInternetCheck.ts)

```typescript
export function useInternetCheck() {
  const hasInternet = async () => {
    // ❌ Recreated every render
    const net = await NetInfo.fetch();
    return Boolean(net.isConnected && net.isInternetReachable);
  };
  return { hasInternet };
}
```

This hook uses **no React primitives** (no `useState`, `useEffect`, `useMemo`). The `hasInternet` function is recreated on every render. It should either be a plain utility function, or if it must be a hook, wrap it in `useCallback`.

---

### 9. `useSecureKey` — Doesn't Need to Be a Hook

**File**: [useSecureKey.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useSecureKey.ts)

Every function inside (`hasKey`, `createKey`, `unlockKey`, `resetKey`) is a pure function that accesses MMKV directly. None use React state or effects. This should be a plain utility module, not a hook. As a hook, it forces the consuming component to re-render if the parent re-renders, even though nothing changed.

---

### 10. `useAddTransaction` — Double Validation

**File**: [useAddTransaction.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useAddTransaction.ts#L31-L66)

`isFormValid` already validates all fields (lines 31-39). Then `submit()` re-validates the exact same conditions (lines 44-66) with individual `console.warn` calls. The second set is dead code — it can never trigger because `submit()` returns early if `!isFormValid`.

```typescript
async function submit() {
  if (isSubmitting || !isFormValid) return; // ← Already guards
  // Lines 44-66 are unreachable:
  if (!amountSpent || ...) { console.warn(...); return; } // Dead code
}
```

---

### 11. `useCategoryAnalytics` — Expensive Computation Outside `useMemo`

**File**: [useCategoryAnalytics.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useCategoryAnalytics.ts#L23-L33)

```typescript
// ❌ Runs on every render, not just when `data` changes
const monthTotal = data.reduce((sum, c) => sum + Number(c.total_amount), 0);
const chartData = data.map((c) => ({ ... }));
const topCategories = chartData.slice(0, 4);
```

These computations run on **every render** of the consuming component, not just when `data` changes. Wrap in `useMemo`:

```typescript
const { monthTotal, chartData, topCategories } = useMemo(() => {
  const monthTotal = data.reduce(...);
  const chartData = data.map(...);
  return { monthTotal, chartData, topCategories: chartData.slice(0, 4) };
}, [data]);
```

---

### 12. `useReceiptProcessor` — Unstable Dependency

**File**: [useReceiptProcessor.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useReceiptProcessor.ts#L66)

```typescript
const run = useCallback(
  async ({ imageUri, categories }) => { ... },
  [hasInternet, receiptAI], // ❌ receiptAI is a new object every render
);
```

`receiptAI` is the return value of `useReceiptAi()`, which creates a new object `{ run, result, isRunning, error }` on every render. This makes the `useCallback` dependency unstable, effectively nullifying the memoization.

```typescript
// ✅ Fix: Depend only on the stable function
const { run: runAI } = useReceiptAi();
// ...
[hasInternet, runAI]; // runAI is useCallback-wrapped, so it's stable
```

---

### 13. `useGeneratePdf` — Subscribes to Entire Store

**File**: [useGeneratePdf.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useGeneratePdf.ts#L30)

```typescript
const { FullName, currencyData } = useAppStore(); // ❌ Subscribes to ALL state
```

This subscribes to the **entire** Zustand store. Any state change (sync status, auth, settings) will cause this hook to re-render. Use a selector:

```typescript
const FullName = useAppStore((s) => s.FullName);
const currencyData = useAppStore((s) => s.currencyData);
```

---

## 🟡 Optimization Opportunities

### 14. `Dimensions.get('window')` Is Static

**File**: [RESPONSIVE.ts](file:///Users/razerak/Desktop/ExpenseManager/src/constant/RESPONSIVE.ts)

```typescript
export const {
  height: hp,
  width: wp,
  fontScale: fs,
  scale: sp,
} = Dimensions.get("window");
```

This runs once at module load and never updates. If the device rotates or enters split-screen, these values become stale. Consider using `useWindowDimensions()` in components or listening to `Dimensions.addEventListener('change', ...)`.

---

### 15. Schema Migration via Try/Catch

**File**: [schema.ts](file:///Users/razerak/Desktop/ExpenseManager/src/storage/schema.ts#L22-L28)

```typescript
try {
  await db.executeSql(
    `ALTER TABLE categories ADD COLUMN category_color_light TEXT;`,
  );
} catch (error) {
  // Column already exists, ignore error
}
```

This pattern doesn't scale. With more migrations, you'll have a growing chain of try/catch blocks. Consider:

- A `schema_version` table tracking the current version
- Migration scripts that run conditionally based on version

---

### 16. `useTransactionDetail` — Artificial Delay

**File**: [useTransactionDetail.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useTransactionDetail.ts#L20-L23)

```typescript
const [data] = await Promise.all([
  getExpenseById(transactionId),
  new Promise((resolve) => setTimeout(resolve, 250)), // Comment says "1 second"
]);
```

This intentionally delays every transaction detail load by 250ms to show a loading spinner. The comment says "Minimum 1 second" but the actual delay is 250ms. This is misleading and adds unnecessary latency — the DB query is almost instant. Remove unless you have a UX justification.

---

### 17. Bootstrap Has No Loading State

**File**: [App.tsx](file:///Users/razerak/Desktop/ExpenseManager/src/App.tsx#L11-L27)

```typescript
function Bootstrap() {
  useEffect(() => {
    (async () => {
      await initDatabase();
      await seedLocalCategories();
    })();
  }, []);

  return <RootNavigation />; // ❌ Renders immediately, before DB is ready
}
```

`RootNavigation` renders before the database is initialized and categories are seeded. If any screen queries the DB during the first render frame, it will fail or return empty data. Add a `ready` state:

```typescript
const [ready, setReady] = useState(false);
useEffect(() => {
  (async () => { await initDatabase(); await seedLocalCategories(); setReady(true); })();
}, []);
if (!ready) return <SplashScreen />;
return <RootNavigation />;
```

---

### 18. `Date.now()` as a Refresh Ticket

**File**: [transactionSlice.ts](file:///Users/razerak/Desktop/ExpenseManager/src/store/slice/transactionSlice.ts#L30)

```typescript
dataUpdateTicket: Date.now(), // Trigger refresh
```

Using `Date.now()` as a "change signal" works but is non-deterministic and harder to debug. A simple incrementing counter is cleaner:

```typescript
refreshData: () => set((state) => ({ dataUpdateTicket: state.dataUpdateTicket + 1 })),
```

---

### 19. Module-Level Mutable State

**File**: [useBackgroundTransactionSync.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useBackgroundTransactionSync.ts#L9)

```typescript
let lastGlobalSyncAttempt = 0; // ❌ Module-level mutable variable
```

This is shared across all instances of the hook. If `useBackgroundTransactionSync()` is ever called in multiple components, they share this variable silently. This is intentional (global cooldown), but should be documented.

---

## 🔵 Code Quality & Consistency

### 20. Inconsistent Naming Conventions

| Pattern               | Examples                       | Issue                          |
| --------------------- | ------------------------------ | ------------------------------ |
| PascalCase state      | `FullName`, `SelectedGender`   | Should be `camelCase`          |
| Misspellings          | `PLATEFORM.ts`                 | Should be `PLATFORM.ts`        |
| Mixed casing in state | `isStep1Skipped` vs `FullName` | Inconsistent within same slice |
| File names            | `hapitic.ts`                   | Should be `haptic.ts`          |

---

### 21. Pervasive `any` Types

| File                                                                                                                             | Line                           | Issue                                |
| -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------ |
| [useCategoryAnalytics.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useCategoryAnalytics.ts#L7)                      | `useState<any[]>`              | Should use analytics type            |
| [expenseRepo.ts](file:///Users/razerak/Desktop/ExpenseManager/src/storage/expenseRepo.ts#L132)                                   | `Promise<any[]>`               | Should use `TransactionPayloadType`  |
| [useSyncTransactions.ts](file:///Users/razerak/Desktop/ExpenseManager/src/hook/useSyncTransactions.ts#L28)                       | `let validTransactions: any[]` | Should use typed array               |
| [transactionGrouping.ts](file:///Users/razerak/Desktop/ExpenseManager/src/util/transactionGrouping.ts#L44)                       | `data: any[]`                  | Should use `TransactionWithCategory` |
| [TrendLineGraph.tsx](file:///Users/razerak/Desktop/ExpenseManager/src/component/AnalyticScreenComponents/TrendLineGraph.tsx#L11) | `graphData: any[]`             | Should use `GraphDataPoint[]`        |

---

### 22. Dead Import in `HomeScreen`

**File**: [HomeScreen.tsx](file:///Users/razerak/Desktop/ExpenseManager/src/screen/HomeScreen/HomeScreen.tsx#L13)

```typescript
import { dumpMMKV } from "../../util/debugMmkv"; // ❌ Never used
```

---

### 23. `authFetch` Hardcodes `Content-Type`

**File**: [apiClient.ts](file:///Users/razerak/Desktop/ExpenseManager/src/services/apiClient.ts#L16)

```typescript
headers: {
  "Content-Type": "application/json", // Always set
  ...(options.headers ?? {}),
}
```

This makes it impossible to send `multipart/form-data` via `authFetch` — the `Content-Type` is always overridden to `application/json`. The `categoriesService.ts` also sets `Content-Type` redundantly in its own call.

```typescript
// ✅ Fix: Only set Content-Type if not provided
headers: {
  ...(!options.headers?.['Content-Type'] && { 'Content-Type': 'application/json' }),
  ...(options.headers ?? {}),
},
```

---

### 24. `uploadService` URL Hostname Replacement Is Fragile

**File**: [uploadService.ts](file:///Users/razerak/Desktop/ExpenseManager/src/services/uploadService.ts#L48-L55)

```typescript
const serverHost = API_URL.split("://")[1].split(":")[0];
const sanitizedUploadUrl = uploadUrl.replace(
  /localhost|127\.0\.0\.1/g,
  serverHost,
);
```

This regex-based URL manipulation is fragile and will break if the URL contains `localhost` in a path segment, query param, or the API_URL format changes. Fix this on the backend side instead.

---

## ✅ Good Suggestions

### 25. Add an `ErrorBoundary`

The app has no error boundary. A crash in any component takes down the entire app. Wrap `RootNavigation` with an error boundary that shows a friendly fallback UI.

### 26. Centralize Magic Strings

MMKV keys like `"device_id"`, `"root_key"`, `"has_seeded_local"`, `"has_synced_backend"`, `"hasCompletedOnboarding"`, etc. are scattered as raw strings across multiple files. Create a `constants/STORAGE_KEYS.ts` to centralize them.

### 27. Create a Row-Mapping Utility

Every repo function manually loops over `result.rows`:

```typescript
const rows = [];
for (let i = 0; i < result.rows.length; i++) {
  rows.push(result.rows.item(i));
}
```

Extract this into a utility: `function mapRows<T>(result: ResultSet): T[]`.

### 28. Add TypeScript Strict Mode

Consider enabling `"strict": true` in `tsconfig.json`. Many of the `any` types and potential null issues would be caught at compile time.

### 29. Consider React Query or TanStack Query

Many hooks (`useMonthlyTransactions`, `useCategoryAnalytics`, `useStorageStatus`, `useTransactionDetail`) manually manage `loading`, `error`, `data` states and `useEffect`-based fetching. This is a textbook use case for React Query, which gives you caching, deduplication, background refetching, and retry logic for free.

---

## Summary by Severity

| Severity        | Count | Key Areas                                                                 |
| --------------- | ----- | ------------------------------------------------------------------------- |
| 🔴 Critical     | 4     | DB singleton, stale closure, hardcoded secret, wrong app version          |
| 🟠 Anti-Pattern | 9     | No year filter, duplicate SQL/utils, non-hooks as hooks, dead code        |
| 🟡 Optimization | 6     | Static dimensions, fragile migrations, artificial delays, no loading gate |
| 🔵 Code Quality | 5     | Naming, `any` types, dead imports, fragile URL parsing                    |
| ✅ Suggestions  | 5     | ErrorBoundary, centralized keys, row mapper, strict TS, React Query       |
