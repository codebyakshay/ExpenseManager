import { useState, useCallback } from "react";
import ImagePicker, { Options } from "react-native-image-crop-picker";
import RNFS from "react-native-fs";

/**
 * A custom hook to handle image selection and cropping using react-native-image-crop-picker.
 * Provides the selected image path, a function to pick/crop the image, and loading/error states.
 */

export const useImagePicker = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectImage = useCallback(
    async (
      options: Options = {
        width: 400,
        height: 400,
        cropping: true,
        cropperCircleOverlay: true,
        mediaType: "photo",
        compressImageQuality: 0.8,
        cropperToolbarTitle: "Edit Profile Picture",
        cropperToolbarColor: "#0A84FF",
        cropperToolbarWidgetColor: "#FFFFFF",
        cropperActiveWidgetColor: "#0A84FF",
        hideBottomControls: false,
        enableRotationGesture: true,
      },
    ) => {
      setIsLoading(true);
      setError(null);

      try {
        const image = await ImagePicker.openPicker(options);
        const tempUri = image.path;

        // 1. Prepare Persistent Path
        const fileName = `profile_${Date.now()}.jpg`;
        const dirPath = `${RNFS.DocumentDirectoryPath}/images`;
        const permPath = `${dirPath}/${fileName}`;

        // 2. Ensure Directory Exists
        await RNFS.mkdir(dirPath);

        // 3. Copy File to Persistent Storage
        await RNFS.copyFile(tempUri, permPath);

        // 4. Update State with RELATIVE Path
        // We only store "images/filename.jpg" so it survives container changes
        const relativePath = `images/${fileName}`;

        console.log("📸 Image moved to persistent storage:", permPath);
        setSelectedImage(relativePath);
        return relativePath;
      } catch (err: any) {
        if (err.message?.includes("User cancelled")) {
          // Silent catch for cancellation
          return null;
        }
        setError(err.message || "Failed to select image");
        console.warn("useImagePicker Error:", err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const clearImage = useCallback(() => {
    setSelectedImage(null);
    ImagePicker.clean().catch((ex) =>
      console.error("Error cleaning temp images", ex),
    );
  }, []);

  return {
    selectedImage,
    selectImage,
    isLoading,
    error,
    clearImage,
  };
};
