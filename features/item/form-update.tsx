'use client';

import { useTransition } from 'react';

import { updateItemAction } from './actions/update';
import { Button, Input } from '@/ui';
import { IItem } from '@/lib/db/types';

interface IProps {
  item: IItem | null;
  close: () => void;
}

export const UpdateItemForm: React.FC<IProps> = ({ close, item }) => {
  const [pending, startTransition] = useTransition();

  async function handle(formData: FormData) {
    if (!item?.id) return;
    const res = await updateItemAction(item.id, formData);
    if (res.ok) close();
  }

  return (
    <form
      action={(fd) => startTransition(() => handle(fd))}
      className="space-y-4 pb-4"
    >
      <Input name="name" label="Name" defaultValue={item?.name} />
      <Input
        name="description"
        label="Description"
        defaultValue={item?.description as string}
      />
      <Input
        name="amount"
        label="Amount"
        type="number"
        defaultValue={item?.amount as number}
      />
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
};
