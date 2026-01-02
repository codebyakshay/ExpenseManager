// src/services/imagePicker.ts
import { launchImageLibrary } from 'react-native-image-picker';

export function pickImage(): Promise<string> {
  return new Promise((resolve, reject) => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
      },
      response => {
        if (response.didCancel) {
          reject(new Error('User cancelled'));
          return;
        }

        if (response.errorCode) {
          reject(new Error(response.errorMessage || 'Picker error'));
          return;
        }

        const uri = response.assets?.[0]?.uri;

        if (!uri) {
          reject(new Error('No image selected'));
          return;
        }

        resolve(uri);
      },
    );
  });
}
