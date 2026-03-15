// src/hook/useSyncTransactions.ts
import { useState, useCallback, useRef } from "react";
import {
  markExpensesAsSynced,
  markExpensesAsFailed,
} from "../storage/expenseRepo";
import { TransactionWithCategory } from "../types/transactionDataType";
import { syncTransactions } from "../services/syncTransactionService";
import {
  requestBatchUploadUrls,
  uploadFileToS3,
} from "../services/uploadService";
import { useAppStore } from "../store/useAppStore";
import RNFS from "react-native-fs";

export function useSyncTransactions() {
  const [isSyncing, setIsSyncing] = useState(false);
  const isSyncingRef = useRef(false);
  const setLastSyncTimestamp = useAppStore(
    (state) => state.setLastSyncTimestamp,
  );

  const sync = useCallback(
    async (pendingTransactions: TransactionWithCategory[]) => {
      if (isSyncingRef.current || pendingTransactions.length === 0) return;

      isSyncingRef.current = true;
      setIsSyncing(true);

      let validTransactions: any[] = [];

      try {
        // --- PHASE 1: Collect local files needing S3 upload ---
        const filesToRequest: any[] = [];
        for (const t of pendingTransactions) {
          if (t.image_uri && !t.image_uri.startsWith("http")) {
            try {
              const stats = await RNFS.stat(t.image_uri);
              const fileName = t.image_uri.split("/").pop() || "image.jpg";
              const extension = fileName.split(".").pop()?.toLowerCase();
              let fileType = "image/jpeg";
              if (extension === "png") fileType = "image/png";
              else if (extension === "webp") fileType = "image/webp";

              if (extension === "gif") {
                console.warn(
                  "GIF images are disabled. Skipping receipt upload for this transaction.",
                );
              } else if (Number(stats.size) <= 5 * 1024 * 1024) {
                filesToRequest.push({
                  local_transaction_id: t.local_transaction_id,
                  file_name: fileName,
                  file_type: fileType,
                  file_size: Number(stats.size),
                });
              }
            } catch (err) {
              console.error("Failed to get stats for", t.image_uri, err);
            }
          }
        }

        // --- PHASE 2: Request batch pre-signed URLs from backend ---
        const lookupMap: Record<string, any> = {};

        if (filesToRequest.length > 0) {
          const { results } = await requestBatchUploadUrls({
            files: filesToRequest,
          });
          results.forEach((res) => {
            lookupMap[res.local_transaction_id] = res;
          });
        }

        // --- PHASE 3: Upload files to S3 in chunks ---
        const CHUNK_SIZE = 5;
        const processedTransactions: any[] = [];

        for (let i = 0; i < pendingTransactions.length; i += CHUNK_SIZE) {
          const chunk = pendingTransactions.slice(i, i + CHUNK_SIZE);

          const chunkResults = await Promise.all(
            chunk.map(async (transaction: any) => {
              const batchData = lookupMap[transaction.local_transaction_id];

              if (!batchData) {
                // LOGIC FIX: If it's a local file but we have no batchData (skipped size check in Phase 1)
                // we MUST nullify the URI so the backend doesn't try to read a local path.
                if (
                  transaction.image_uri &&
                  !transaction.image_uri.startsWith("http")
                ) {
                  return { ...transaction, image_uri: null };
                }
                return transaction;
              }

              try {
                // Perform the actual S3 upload
                await uploadFileToS3(batchData.upload_url, batchData.fields, {
                  uri: transaction.image_uri,
                  type: batchData.file_type || "image/jpeg", // fallback if not in response
                  name: transaction.image_uri.split("/").pop() || "image.jpg",
                });

                return {
                  ...transaction,
                  image_uri: batchData.file_url,
                };
              } catch (uploadError) {
                console.error(
                  `Upload failed for transaction ${transaction.local_transaction_id}`,
                  uploadError,
                );
                await markExpensesAsFailed(transaction.local_transaction_id);
                return null;
              }
            }),
          );

          chunkResults.forEach((res) => {
            if (res !== null) processedTransactions.push(res);
          });
        }

        validTransactions = processedTransactions;

        if (validTransactions.length === 0) {
          isSyncingRef.current = false;
          setIsSyncing(false);
          return;
        }

        const response = await syncTransactions(validTransactions);

        if (response.synced_transaction_ids?.length) {
          await markExpensesAsSynced(response.synced_transaction_ids);
          setLastSyncTimestamp(Date.now());
        }

        return response;
      } catch (err) {
        console.error("Sync failed", err);
        // MARK FAILED: If the main sync request fails, mark these "valid" transactions as failed
        if (validTransactions.length > 0) {
          const idsToMarkFailed = validTransactions.map(
            (t) => t.local_transaction_id,
          );
          await markExpensesAsFailed(idsToMarkFailed);
        }
        throw err;
      } finally {
        isSyncingRef.current = false;
        setIsSyncing(false);
      }
    },
    [setLastSyncTimestamp],
  );

  return {
    sync,
    isSyncing,
  };
}
