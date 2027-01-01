export type SyncStatus = "pending" | "synced" | "failed";

export interface SyncMetadata {
  createdAt: string;
  updatedAt: string;
  syncStatus: SyncStatus;
  serverId?: string;
  lastSyncedAt?: string;
}

export type SyncEntityType =
  | "quotation"
  | "customer"
  | "bill";

export type SyncOperation =
  | "create"
  | "update"
  | "delete";

export interface SyncQueueItem {
  id: string;
  entityType: SyncEntityType;
  entityId: string;
  operation: SyncOperation;
  createdAt: string;
  retryCount: number;
  status: "pending" | "processing" | "failed";
}