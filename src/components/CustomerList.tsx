import { memo } from 'react';
import type { Customer } from '../types';

interface Props {
  customers: Customer[];
  onEdit: (c: Customer) => void;
}

function CustomerListBase({ customers, onEdit }: Props) {
  if (customers.length === 0) {
    return <p className="empty">No customers yet.</p>;
  }

  return (
    <ul className="customer-list">
      {customers.map((c) => (
        <li key={c.id} className="customer-item">
          <div className="customer-row">
            <div className="customer-info">
              <div className="customer-name">{c.name}</div>
              <div className="customer-meta">
                {c.company} · {c.email}
              </div>
              <div className="customer-notes">{c.notes}</div>
            </div>
            <button onClick={() => onEdit(c)}>Edit</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export const CustomerList = memo(CustomerListBase);
