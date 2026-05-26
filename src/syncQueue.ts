import { db } from './db';
import { saveCustomer } from './api';
import type { Customer } from './types';

let syncing = false;

export async function enqueue(payload: Customer): Promise<void> {
  await db.queue.add({
    op: 'save',
    payload,
    createdAt: Date.now(),
  });
}

export async function processQueue(): Promise<void> {
  if (syncing) return;
  syncing = true;
  try {
    const items = await db.queue.orderBy('createdAt').toArray();
    for (const item of items) {
      try {
        await saveCustomer(item.payload);
        await db.queue.delete(item.id!);
      } catch (err) {
        console.error('[sync] failed to sync queue item', item, err);
      }
    }
  } finally {
    syncing = false;
  }
}

if (typeof window !== 'undefined' && 'serviceWorker' in navigator && 'SyncManager' in window) {
  navigator.serviceWorker.ready
    .then((reg) => (reg as any).sync.register('sync-queue'))
    .catch(() => {
      /* sync not available */
    });
}
