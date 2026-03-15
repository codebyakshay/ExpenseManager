import NetInfo from "@react-native-community/netinfo";

/**
 * Checks if internet is reachable.
 */
export const checkHasInternet = async (): Promise<boolean> => {
  try {
    const net = await NetInfo.fetch();
    return Boolean(net.isConnected && net.isInternetReachable);
  } catch {
    return false;
  }
};
