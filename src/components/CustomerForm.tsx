import { useState } from 'react';
import type { Customer } from '../types';

interface Props {
  initial: Customer;
  onSave: (c: Customer) => Promise<void>;
  onCancel: () => void;
}

export function CustomerForm({ initial, onSave, onCancel }: Props) {
  const [name, setName] = useState(initial.name);
  const [email, setEmail] = useState(initial.email);
  const [company, setCompany] = useState(initial.company);
  const [notes, setNotes] = useState(initial.notes);
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    const id = initial.id || String(Date.now());
    const customer: Customer = {
      id,
      name: name.trim(),
      email,
      company,
      notes,
      updatedAt: Date.now(),
    };
    await onSave(customer);
    setSaving(false);
  };

  return (
    <form className="customer-form" onSubmit={submit}>
      <h2>{initial.id ? 'Edit customer' : 'New customer'}</h2>
      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Email
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Company
        <input value={company} onChange={(e) => setCompany(e.target.value)} />
      </label>
      <label>
        Notes (internal)
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </label>
      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
