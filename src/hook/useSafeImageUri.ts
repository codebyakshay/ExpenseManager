import { useState, useEffect } from "react";
import { getSafeImageUri } from "../util/fileUtils";

/**
 * A hook that takes a stored image path (relative or absolute)
 * and returns a resolved absolute URI that can be used by the Image component.
 *
 * @param path The stored image path
 * @returns The resolved URI string, or null
 */
export const useSafeImageUri = (path: string | null | undefined) => {
  const [resolvedUri, setResolvedUri] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const resolve = async () => {
      const uri = await getSafeImageUri(path);
      if (isMounted) {
        setResolvedUri(uri);
      }
    };

    resolve();

    return () => {
      isMounted = false;
    };
  }, [path]);

  return resolvedUri;
};
