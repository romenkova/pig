'use client';

import { useState, useTransition } from 'react';

import { createItemAction } from './actions/create';
import { Button, Input, Select, toast } from '@/ui';
import { TypeSelector } from './ui/type-selector';
import { ItemSelect } from '@/lib/db/types';
import { useMonthSlug } from '@/hooks';
import { categories } from './utils/categories';

interface Props {
  close: () => void;
  defaultType: ItemSelect['type'];
}

export const CreateItemForm: React.FC<Props> = ({
  close,
  defaultType = 'income',
}) => {
  const { month } = useMonthSlug();
  const [pending, startTransition] = useTransition();
  const [type, setType] = useState<ItemSelect['type']>(defaultType);

  /**
   * Submit a new item using the provided form data, augmenting it with the current type and month.
   *
   * The function sets the `type` field (falling back to `"income"`) and the `month` field on `formData`,
   * calls the backend action to create the item, and on success shows a success toast and closes the form.
   *
   * @param formData - The FormData collected from the form to be submitted
   */
  async function handle(formData: FormData) {
    formData.set('type', type ?? 'income');
    formData.set('month', month);
    const res = await createItemAction(formData);
    if (res.ok) {
      toast.success('Record created');
      close();
    }
  }

  return (
    <form
      action={(fd) => startTransition(() => handle(fd))}
      className="space-y-4 pb-4"
    >
      <TypeSelector onChange={setType} value={type} />
      <Input name="name" label="Name" placeholder="Salary" />
      <Input
        name="description"
        label="Description"
        placeholder="Salary for this month"
      />
      <Input name="amount" label="Amount" type="number" placeholder="1000" />
      <Select name="category" label="Category" defaultValue="other">
        {categories.map(({ id, label }) => (
          <option key={`${id}-${label}`} value={id ?? 'other'}>
            {label}
          </option>
        ))}
      </Select>
      <div className="grid grid-cols-2 gap-4 pt-2">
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