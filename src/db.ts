import Dexie, { Table } from 'dexie';
import type { Customer, QueueItem } from './types';

class CrmDB extends Dexie {
  customers!: Table<Customer, string>;
  queue!: Table<QueueItem, number>;

  constructor() {
    super('mini-crm');
    this.version(1).stores({
      customers: 'id, name, email, updatedAt',
      queue: '++id, op, createdAt',
    });
  }
}

export const db = new CrmDB();
