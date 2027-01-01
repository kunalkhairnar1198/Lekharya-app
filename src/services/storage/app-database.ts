import Dexie, { type Table } from "dexie";

import type { QuotationRecord } from "@/features/quotations/types/quotation-record.types";
import type { SyncQueueItem } from "./types/storage.types";

class AppDatabase extends Dexie {
  quotations!: Table<QuotationRecord, string>;
  syncQueue!: Table<SyncQueueItem, string>;

  constructor() {
    super("lekharya-db");

    this.version(1).stores({
      quotations:
        "id, quotationNumber, status, updatedAt, syncStatus",

      syncQueue:
        "id, entityType, entityId, operation, createdAt, status",
    });
  }
}

export const db = new AppDatabase();