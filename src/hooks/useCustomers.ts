import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { db } from '../db';
import { fetchCustomers, saveCustomer as apiSave } from '../api';
import { enqueue } from '../syncQueue';
import type { Customer } from '../types';

async function loadCustomers(): Promise<Customer[]> {
  try {
    const remote = await fetchCustomers();
    await db.customers.bulkPut(remote);
    return remote;
  } catch {
    return db.customers.toArray();
  }
}

export function useCustomers() {
  return useQuery({
    queryKey: ['customers'],
    queryFn: loadCustomers,
    staleTime: 60_000,
  });
}

export function useSaveCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (customer: Customer) => {
      await db.customers.put(customer);

      queryClient.setQueryData<Customer[]>(['customers'], (prev) => {
        if (!prev) return [customer];
        const exists = prev.some((c) => c.id === customer.id);
        return exists
          ? prev.map((c) => (c.id === customer.id ? customer : c))
          : [...prev, customer];
      });

      if (navigator.onLine) {
        await apiSave(customer);
      } else {
        await enqueue(customer);
      }

      return customer;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customer'] });
    },
  });
}
