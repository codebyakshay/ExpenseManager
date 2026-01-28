import { useState, useEffect, useCallback } from "react";
import { useNetInfo } from "@react-native-community/netinfo";
import {
  getStorageStatus,
  StorageStatusResponse,
} from "../services/deviceService";

/**
 * Helper to format bytes into a human-readable string (KB, MB, GB).
 */
export const formatBytes = (bytes: number, decimals: number = 2): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

export function useStorageStatus() {
  const [data, setData] = useState<StorageStatusResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const netInfo = useNetInfo();

  const isOffline = netInfo.isConnected === false;

  const fetchStatus = useCallback(async () => {
    // Don't even try if we know we are offline
    if (netInfo.isConnected === false) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await getStorageStatus();
      setData(result);
    } catch (err: any) {
      console.error("Storage status fetch error:", err);
      setError(err.message || "Failed to fetch storage status");
    } finally {
      setIsLoading(false);
    }
  }, [netInfo.isConnected]);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  const totalStorage = data ? formatBytes(data.limit_bytes, 1) : "0 MB";
  const remainingBytes = data ? data.limit_bytes - data.used_bytes : 0;
  const remainingStorage = formatBytes(remainingBytes, 1);

  const storageItems =
    data?.storageData?.map((item) => ({
      id: item.id,
      name: item.name,
      color: item.color,
      valueMB: item.valueBytes / (1024 * 1024), // For component compatibility
      percentage:
        data.limit_bytes > 0 ? (item.valueBytes / data.limit_bytes) * 100 : 0,
      formattedValue: formatBytes(item.valueBytes, 1),
    })) || [];

  return {
    isLoading,
    isOffline,
    totalLimitBytes: data?.limit_bytes || 0,
    totalStorage,
    remainingStorage,
    storageItems,
    refresh: fetchStatus,
    error,
  };
}
