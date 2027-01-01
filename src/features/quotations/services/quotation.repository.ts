
import { db } from "@/services/storage/app-database";
import type { SyncQueueItem } from "@/services/storage/types/storage.types";
import type { QuotationRecord } from "../types/quotation-record.types";
import type { ValidatedQuotationFormValues } from "../types/quotation-form.types";

export async function createQuotation(
  data: ValidatedQuotationFormValues,
): Promise<QuotationRecord> {
  const now = new Date().toISOString();
  const id = crypto.randomUUID();

  const quotation: QuotationRecord = {
    ...data,
    id,
    createdAt: now,
    updatedAt: now,
    syncStatus: "pending",
  };

  const queueItem: SyncQueueItem = {
    id: crypto.randomUUID(),
    entityType: "quotation",
    entityId: id,
    operation: "create",
    createdAt: now,
    retryCount: 0,
    status: "pending",
  };

  await db.transaction(
    "rw",
    db.quotations,
    db.syncQueue,
    async () => {
      await db.quotations.add(quotation);
      await db.syncQueue.add(queueItem);
    },
  );

  return quotation;
}

export async function getAllQuotations(): Promise<QuotationRecord[]> {
  return db.quotations.orderBy("updatedAt").reverse().toArray();
}

export async function getQuotationById(
  id: string,
): Promise<QuotationRecord | undefined> {
  return db.quotations.get(id);
}
