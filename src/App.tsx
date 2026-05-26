import { useState } from 'react';
import { useCustomers, useSaveCustomer } from './hooks/useCustomers';
import { CustomerList } from './components/CustomerList';
import { CustomerForm } from './components/CustomerForm';
import type { Customer } from './types';

const blank: Customer = {
  id: '',
  name: '',
  email: '',
  company: '',
  notes: '',
  updatedAt: 0,
};

export default function App() {
  const [editing, setEditing] = useState<Customer | null>(null);
  const { data: customers = [], isLoading, error } = useCustomers();
  const saveCustomer = useSaveCustomer();

  return (
    <div className="app">
      <header>
        <h1>Mini CRM</h1>
        <button onClick={() => setEditing(blank)}>+ New customer</button>
      </header>

      {error && <div className="banner">Failed to load: {String(error)}</div>}

      {isLoading ? (
        <p>Loading…</p>
      ) : (
        <CustomerList
          customers={customers}
          onEdit={(c) => setEditing(c)}
        />
      )}

      {editing && (
        <CustomerForm
          initial={editing}
          onCancel={() => setEditing(null)}
          onSave={async (data) => {
            await saveCustomer.mutateAsync(data);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
