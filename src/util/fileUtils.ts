import RNFS from "react-native-fs";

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

  // Case 1: Already a relative path (ideal state)
  // If it doesn't start with '/', it's likely "images/foo.jpg"
  if (!path.startsWith("/")) {
    const fullPath = `${RNFS.DocumentDirectoryPath}/${path}`;
    const exists = await RNFS.exists(fullPath);
    return exists ? `file://${fullPath}` : null;
  }

  // Case 2: It is an Absolute Path. Check validity.
  const exists = await RNFS.exists(path);
  if (exists) {
    return path.startsWith("file://") ? path : `file://${path}`;
  }

  // Case 3: Absolute Path is invalid (iOS container changed). Attempt Recovery.
  // Extract filename from the old absolute path
  const fileName = path.split("/").pop();
  if (fileName) {
    // Construct new path in the current container
    const recoveredPath = `${RNFS.DocumentDirectoryPath}/images/${fileName}`;
    const recoveredExists = await RNFS.exists(recoveredPath);

    if (recoveredExists) {
      console.log("♻️ Recovered stale image path:", fileName);
      return `file://${recoveredPath}`;
    }
  }

  console.warn("❌ Could not recover image path:", path);
  return null;
};
