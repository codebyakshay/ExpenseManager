import { API_URL } from "@env";
import { authFetch } from "./apiClient";

export type UploadRequestPayload = {
  local_transaction_id: string;
  file_name: string;
  file_type: string;
  file_size: number;
};

export type BatchUploadRequestPayload = {
  files: UploadRequestPayload[];
};

export type BatchUploadResult = {
  local_transaction_id: string;
  upload_url: string;
  fields: Record<string, string>;
  file_url: string;
};

export type BatchUploadResponse = {
  results: BatchUploadResult[];
};

export async function requestBatchUploadUrls(
  payload: BatchUploadRequestPayload,
): Promise<BatchUploadResponse> {
  const res = await authFetch(`${API_URL}/api/upload-request`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message ?? "Failed to get batch upload URLs");
  }

  return res.json();
}

export async function uploadFileToS3(
  uploadUrl: string,
  fields: Record<string, string>,
  file: { uri: string; type: string; name: string },
) {
  // In production, we use the uploadUrl exactly as returned by the backend.
  // The backend now provides a clean, pre-signed S3 URL.
  const sanitizedUploadUrl = uploadUrl;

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
