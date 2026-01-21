import { useState, useCallback } from "react";
import ImagePicker, { Options } from "react-native-image-crop-picker";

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
        // --- Visual Customizations ---
        cropperToolbarTitle: "Edit Profile Picture", // Custom Title
        cropperToolbarColor: "#0A84FF", // Sets toolbar background color
        cropperToolbarWidgetColor: "#FFFFFF", // Sets toolbar text/icon color
        cropperActiveWidgetColor: "#0A84FF", // Sets color of active widgets (like rotation)
        cropperStatusBarColor: "#000000", // Status bar color during cropping
        hideBottomControls: false, // Set to true for a cleaner look
        enableRotationGesture: true, // Allow users to rotate image with 2 fingers
      },
    ) => {
      setIsLoading(true);
      setError(null);

      try {
        const image = await ImagePicker.openPicker(options);
        const uri = image.path;
        setSelectedImage(uri);
        return uri;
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
