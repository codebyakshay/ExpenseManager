import { API_URL } from "@env";
import { authFetch } from "./apiClient";
import RNFS from "react-native-fs";

export type UploadRequestPayload = {
  local_transaction_id: string;
  file_name: string;
  file_type: string;
  file_size: number;
};

export type UploadResponse = {
  upload_url: string;
  fields: Record<string, string>;
  file_url: string;
  expires_in: number;
};

export async function requestUploadUrl(
  payload: UploadRequestPayload,
): Promise<UploadResponse> {
  const res = await authFetch(`${API_URL}/api/uploads/request`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message ?? "Failed to get upload URL");
  }

  return res.json();
}

export async function uploadFileToS3(
  uploadUrl: string,
  fields: Record<string, string>,
  file: { uri: string; type: string; name: string },
) {
  // FIX: Replace localhost with the actual server IP from .env
  // We extract just the hostname from API_URL (e.g. "192.168.29.58")
  const serverHost = API_URL.split("://")[1].split(":")[0];

  const sanitizedUploadUrl = uploadUrl.replace(
    /localhost|127\.0\.0\.1/g,
    serverHost,
  );

  const formData = new FormData();

  // Append all S3 fields first
  Object.entries(fields).forEach(([key, value]) => {
    formData.append(key, value);
  });

  // Append the file last (S3 requirement)
  formData.append("file", {
    uri: file.uri,
    type: file.type,
    name: file.name,
  } as any);

  const res = await fetch(sanitizedUploadUrl, {
    method: "POST",
    body: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  if (res.status === 204) {
    return true;
  }

  throw new Error(`S3 Upload failed with status: ${res.status}`);
}

/**
 * Orchestrates the entire image upload process:
 * 1. Checks file size and mime type
 * 2. Requests a pre-signed S3 URL from the backend
 * 3. Uploads the file to S3
 * 4. Returns the final remote URL
 */
export async function processAndUploadImage(transaction: {
  image_uri: string;
  local_transaction_id: string;
}): Promise<string | null> {
  if (
    !transaction.image_uri ||
    transaction.image_uri === "[object Object]" ||
    transaction.image_uri.includes("[object Object]")
  ) {
    console.warn(
      `Skipping upload for ${transaction.local_transaction_id}: Invalid image URI`,
      transaction.image_uri,
    );
    return null;
  }

  const stats = await RNFS.stat(transaction.image_uri);
  const fileSize = Number(stats.size);
  const fileName = transaction.image_uri.split("/").pop() || "image.jpg";

  // Mime type detection
  const extension = fileName.split(".").pop()?.toLowerCase();
  let fileType = "image/jpeg";
  if (extension === "png") fileType = "image/png";
  else if (extension === "gif") fileType = "image/gif";

  // Client-side size check (5MB limit)
  if (fileSize > 5 * 1024 * 1024) {
    console.warn(
      `Skipping upload for ${transaction.local_transaction_id}: File too large (${fileSize} bytes)`,
    );
    return null;
  }

  // Request Pre-signed URL
  const { upload_url, fields, file_url } = await requestUploadUrl({
    local_transaction_id: transaction.local_transaction_id,
    file_name: fileName,
    file_type: fileType,
    file_size: fileSize,
  });

  // Upload to S3
  await uploadFileToS3(upload_url, fields, {
    uri: transaction.image_uri,
    type: fileType,
    name: fileName,
  });

  return file_url;
}
