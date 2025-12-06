'use client';

import { useTransition } from 'react';
import { createItemAction } from './actions/create';
import { Button, ErrorText, Input, Select, toast } from '@/ui/primitives';
import { TypeSelector } from './ui/type-selector';
import { ItemSelect } from '@/lib/db/types';
import { useMonthSlug } from '@/hooks';
import { categories } from './utils/categories';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { itemSchema, ItemSchemaType } from './actions/item-schema';
import { updateItemAction } from './actions/update';
import { DeleteView } from './view-delete';
import { repeatsOptions } from './utils/repeats';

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
      repeats: item?.repeats ?? 'none',
      repeatsCount: item?.repeatsCount ?? 0,
      startPay: item?.startPay
        ? (item?.startPay).toISOString().split('T')[0]
        : '',
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    startTransition(async () => {
      let res;

      const dataToSave = {
        ...data,
        startPay: data.startPay ? new Date(data.startPay) : null,
      };

      if (isUpdate) {
        res = await updateItemAction(item.id, dataToSave);
      } else {
        res = await createItemAction(dataToSave);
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

  const repeats = useWatch({ name: 'repeats', control });
  const type = useWatch({ name: 'type', control });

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

      <Controller
        control={control}
        name="startPay"
        render={({ field: { onChange, value } }) => (
          <Input
            error={errors.startPay?.message}
            label={
              type === 'subscription'
                ? 'Subscription starts at'
                : 'Payment date'
            }
            type="date"
            value={typeof value === 'string' ? value : undefined}
            onChange={onChange}
          />
        )}
      />
      <div>
        <label className="text-sm text-neutral-600 dark:text-neutral-400 block mb-1">
          Repeat
        </label>
        <div>
          <div className="flex items-center space-x-4">
            {repeats !== 'none' && (
              <>
                <span>Every</span>
                <Input
                  className="w-16"
                  error={!!errors.repeatsCount?.message}
                  type="tel"
                  {...register('repeatsCount')}
                />
              </>
            )}
            <Controller
              control={control}
              name="repeats"
              render={({ field: { onChange, value } }) => (
                <Select
                  error={!!errors.repeats?.message}
                  className="w-40"
                  value={value}
                  onChange={onChange}
                >
                  {repeatsOptions.map(({ id, label }) => (
                    <option key={`${id}-${label}`} value={id ?? 'other'}>
                      {label}
                    </option>
                  ))}
                </Select>
              )}
            />
          </div>
          {(!!errors.repeats?.message || !!errors.repeatsCount?.message) && (
            <>
              <ErrorText>{errors.repeats?.message}</ErrorText>
              <ErrorText>{errors.repeatsCount?.message}</ErrorText>
            </>
          )}
        </div>
      </div>
      <Input
        error={errors.amount?.message}
        label="Amount"
        type="tel"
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
