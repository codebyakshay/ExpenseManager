export interface TransactionPayloadType {
  image_uri?: string | null;
  amount: number;
  vendorName: string;
  transaction_timestamp: number;
  category_id: number;
  note?: string | null;
}

export interface TransactionWithCategory {
  id: number;
  local_transaction_id: string;
  vendor_name: string;
  amount: number;
  image_uri?: string | null;
  note?: string | null;
  transaction_timestamp: number;
  created_at?: number;

  sync_status: "pending" | "synced" | "failed";

  category_id?: number;
  category_name: string;
  category_icon_name: string;
  category_color: string;
  category_color_light: string;
}
