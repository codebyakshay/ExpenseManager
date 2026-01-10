import { useEffect, useState } from "react";
import NetInfo from "@react-native-community/netinfo";

/**
 * Hook that subscribes to network status changes.
 * Exposes a stable boolean `hasInternet` indicating internet reachability.
 */
export function useInternetCheck() {
  const hasInternet = async (): Promise<boolean> => {
    try {
      const net = await NetInfo.fetch();
      return Boolean(net.isConnected && net.isInternetReachable);
    } catch {
      return false;
    }
  };

  return { hasInternet };
}
