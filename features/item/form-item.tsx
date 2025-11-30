'use client';

import { useTransition } from 'react';
import { createItemAction } from './actions/create';
import { Button, Input, Select, toast } from '@/ui/primitives';
import { TypeSelector } from './ui/type-selector';
import { ItemSelect } from '@/lib/db/types';
import { useMonthSlug } from '@/hooks';
import { categories } from './utils/categories';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { itemSchema, ItemSchemaType } from './actions/item-schema';
import { updateItemAction } from './actions/update';
import { DeleteView } from './view-delete';

interface Props {
  close: () => void;
  defaultType?: ItemSelect['type'];
  item?: ItemSelect;
}

export const ItemForm: React.FC<Props> = ({
  close,
  defaultType = 'income',
  item,
}) => {
  const { month } = useMonthSlug();
  const [pending, startTransition] = useTransition();
  const isUpdate = !!item?.id;

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    control,
  } = useForm<ItemSchemaType>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      amount: item?.amount ?? 0,
      type: item?.type ?? defaultType,
      category: item?.category ?? 'other',
      description: item?.description ?? '',
      month: item?.month ?? month,
      name: item?.name ?? '',
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    startTransition(async () => {
      let res;
      if (isUpdate) {
        res = await updateItemAction(item.id, data);
      } else {
        res = await createItemAction(data);
      }

      if (res.data?.status === 'ok') {
        close();
        toast.success(`Record ${isUpdate ? 'updated' : 'created'}`);
        return;
      }

      if (res.validationErrors) {
        res.validationErrors.forEach(({ fieldName, message }) => {
          setError(fieldName, { message });
        });
        return;
      }

      if (res.serverError) toast.error(res.serverError);
    });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4 pb-4">
      <Controller
        control={control}
        name="type"
        render={({ field: { onChange, value } }) => (
          <TypeSelector onChange={onChange} value={value} />
        )}
      />
      <Input
        error={errors.name?.message}
        label="Name"
        placeholder="Salary"
        {...register('name')}
      />
      <Input
        error={errors.description?.message}
        label="Description"
        placeholder="Salary for this month"
        {...register('description')}
      />
      <Input
        error={errors.amount?.message}
        label="Amount"
        type="number"
        placeholder="1000"
        {...register('amount')}
      />
      <Controller
        control={control}
        name="category"
        render={({ field: { onChange, value } }) => (
          <Select value={value} onChange={onChange} label="Category">
            {categories.map(({ id, label }) => (
              <option key={`${id}-${label}`} value={id ?? 'other'}>
                {label}
              </option>
            ))}
          </Select>
        )}
      />
      {isUpdate && <DeleteView close={close} id={item.id} />}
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
