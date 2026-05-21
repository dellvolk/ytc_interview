export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  notes: string;
  updatedAt: number;
}

export interface QueueItem {
  id?: number;
  op: 'save';
  payload: any;
  createdAt: number;
}
