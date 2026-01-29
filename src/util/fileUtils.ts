import RNFS from "react-native-fs";

// Cache to store resolved URIs and avoid redundant filesystem checks
const uriCache = new Map<string, string | null>();

/**
 * Ensures an image path is valid for display, handling:
 * 1. Relative paths (stored as "images/filename.jpg") -> prepends current DocumentDirectoryPath
 * 2. Legacy absolute paths (broken by iOS updates) -> extracts filename and finds it in current container
 * 3. Valid absolute paths -> returns as is
 *
 * @param path The stored image path (relative or absolute)
 * @returns A promise resolving to the valid absolute path string, or null if not found
 */
export const getSafeImageUri = async (
  path: string | null | undefined,
): Promise<string | null> => {
  if (!path) return null;

  // Check cache first
  if (uriCache.has(path)) {
    return uriCache.get(path)!;
  }

  let result: string | null = null;

  // Check if it is an absolute path (starts with / or file://)
  const isAbsolute = path.startsWith("/") || path.startsWith("file://");

  if (!isAbsolute) {
    const fullPath = `${RNFS.DocumentDirectoryPath}/${path}`;
    const exists = await RNFS.exists(fullPath);
    result = exists ? `file://${fullPath}` : null;
  } else {
    // Case 2: It is an Absolute Path. Check validity.
    // Optimization: If the path already points to our CURRENT DocumentDirectoryPath,
    // we can trust it and skip the fs.exists() check for even better performance.
    if (path.includes(RNFS.DocumentDirectoryPath)) {
      result = path.startsWith("file://") ? path : `file://${path}`;
    } else {
      const exists = await RNFS.exists(path);
      if (exists) {
        result = path.startsWith("file://") ? path : `file://${path}`;
      } else {
        // Case 3: Absolute Path is invalid (iOS container changed). Attempt Recovery.
        // Extract filename from the old absolute path
        const fileName = path.split("/").pop();
        if (fileName) {
          // Attempt recovery from both images and receipts folders
          const possiblePaths = [
            `${RNFS.DocumentDirectoryPath}/images/${fileName}`,
            `${RNFS.DocumentDirectoryPath}/receipts/${fileName}`,
          ];

          for (const p of possiblePaths) {
            if (await RNFS.exists(p)) {
              console.log("♻️ Recovered stale image path:", fileName);
              result = `file://${p}`;
              break;
            }
          }
        }
      }
    }
  }

  if (!result) {
    console.warn("❌ Could not recover image path:", path);
  }

  // Store result in cache (even if null to avoid re-checking non-existent files)
  uriCache.set(path, result);
  return result;
};
