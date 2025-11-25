'use client';

import { useState, useTransition } from 'react';

import { updateItemAction } from './actions/update';
import { Button, Input, Select, toast } from '@/ui';
import { ItemSelect } from '@/lib/db/types';
import { DeleteButton } from './ui/delete-button';
import { deleteItemAction } from './actions/delete';
import { TypeSelector } from './ui/type-selector';
import { categories } from './utils/categories';

interface IProps {
  item: ItemSelect | null;
  close: () => void;
}

export const UpdateItemForm: React.FC<IProps> = ({ close, item }) => {
  const [isSavePending, startSaveTransition] = useTransition();
  const [isDeletePending, startDeleteTransition] = useTransition();

  const [type, setType] = useState<ItemSelect['type']>(item?.type ?? 'income');

  async function handleUpdate(formData: FormData) {
    if (!item?.id) return;
    formData.set('type', type ?? 'income');
    formData.set('id', item.id.toString());
    const res = await updateItemAction(formData);
    if (res.ok) {
      toast.success('Record updated');
      close();
    }
  }

  async function handleDelete() {
    if (!item?.id) return;
    const res = await deleteItemAction(item.id);
    if (res?.ok) {
      toast.success('Record deleted');
      close();
    }
  }

  return (
    <form
      action={(fd) => startSaveTransition(() => handleUpdate(fd))}
      className="space-y-4 pb-4"
    >
      <TypeSelector onChange={setType} value={type} />
      <Input
        name="name"
        label="Name"
        defaultValue={item?.name}
        placeholder="Salary"
      />
      <Input
        name="description"
        label="Description"
        defaultValue={item?.description as string}
        placeholder="Salary for this month"
      />
      <Input
        name="amount"
        label="Amount"
        type="number"
        defaultValue={item?.amount as number}
        placeholder="1000"
        max={type === 'expense' ? 0 : 5000000}
        min={type === 'expense' ? -5000000 : 0}
      />
      <Select
        name="category"
        label="Category"
        defaultValue={item?.category ?? 'other'}
      >
        {categories.map(({ id, label }) => (
          <option key={`${id}-${label}`} value={id ?? 'other'}>
            {label}
          </option>
        ))}
      </Select>
      <DeleteButton
        isLoading={isDeletePending}
        onClick={() => startDeleteTransition(handleDelete)}
      />
      <div className="grid grid-cols-2 gap-4">
        <Button type="button" variant="secondary" onClick={close}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSavePending}>
          Save
        </Button>
      </div>
    </form>
  );
};
