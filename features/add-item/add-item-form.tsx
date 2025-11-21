'use client';

import { useTransition } from 'react';
import { createItemAction } from './create-item-action';
import { Button, Input } from '@/components/ui';

export function AddItemForm({ close }: { close: () => void }) {
  const [pending, startTransition] = useTransition();

  async function handle(formData: FormData) {
    const res = await createItemAction(formData);
    if (res.ok) close();
  }

  return (
    <form
      action={(fd) => startTransition(() => handle(fd))}
      className="space-y-4 pb-4"
    >
      <Input name="name" label="Name" />
      <Input name="description" label="Description" />
      <Input name="amount" label="Amount" type="number" />

      <div className="grid grid-cols-2 gap-4">
        <Button type="button" variant="secondary" onClick={close}>
          Cancel
        </Button>
        <Button type="submit" isLoading={pending}>
          Save
        </Button>
      </div>
    </form>
  );
}
