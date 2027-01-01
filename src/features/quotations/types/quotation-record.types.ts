import type { Quotation } from "./quotation.types";
import type { SyncMetadata } from "@/services/storage/types/storage.types";

export interface QuotationRecord extends Quotation, SyncMetadata {
  id: string;
}