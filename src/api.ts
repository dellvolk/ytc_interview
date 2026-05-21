import type { Customer } from './types';

const LATENCY = 350;
const FAIL_RATE = 0.1;

let serverCustomers: Customer[] = [
  {
    id: 'c1',
    name: 'Acme Inc.',
    email: 'contact@acme.test',
    company: 'Acme',
    notes: 'Internal: discount approved up to 20%, contract renewal in Q3',
    updatedAt: Date.now() - 1000 * 60 * 60 * 4,
  },
  {
    id: 'c2',
    name: 'Globex',
    email: 'hello@globex.test',
    company: 'Globex',
    notes: 'Internal: CFO complained about onboarding — escalate to AM',
    updatedAt: Date.now() - 1000 * 60 * 30,
  },
  {
    id: 'c3',
    name: 'Initech',
    email: 'office@initech.test',
    company: 'Initech',
    notes: 'Internal: paying late, finance freezes net-30 after next invoice',
    updatedAt: Date.now() - 1000 * 60 * 10,
  },
];

function withLatency<T>(value: T): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < FAIL_RATE) {
        reject(new Error('Network error'));
      } else {
        resolve(value);
      }
    }, LATENCY);
  });
}

export async function fetchCustomers(): Promise<Customer[]> {
  return withLatency(serverCustomers.map((c) => ({ ...c })));
}

export async function saveCustomer(customer: Customer): Promise<Customer> {
  const idx = serverCustomers.findIndex((c) => c.id === customer.id);
  if (idx >= 0) {
    serverCustomers[idx] = { ...customer };
  } else {
    serverCustomers = [...serverCustomers, { ...customer }];
  }
  return withLatency({ ...customer });
}
