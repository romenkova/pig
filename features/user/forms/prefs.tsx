'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTransition } from 'react';
import { Button, Input, toast } from '@/ui/primitives';
import { usePrefs } from '@/context/user-prefs-context';
import { updateUserPrefsAction } from '../server/actions/update-user-prefs/action';
import {
  updateUserPrefsSchema,
  UpdateUserPrefsSchemaType,
} from '../server/actions/update-user-prefs/schema';
import { CurrencySigns } from '../views/ui/currency-signs';

export function PrefsForm() {
  const { currencyLabel, refetch } = usePrefs();
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    setValue,
  } = useForm<UpdateUserPrefsSchemaType>({
    resolver: zodResolver(updateUserPrefsSchema),
    defaultValues: { currencyLabel: currencyLabel ?? '' },
  });

  const onSubmit = handleSubmit(async (data) => {
    startTransition(async () => {
      const res = await updateUserPrefsAction(data);

      if (res.data?.status === 'ok') {
        await refetch();
        toast.success('Saved');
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
    <form className="space-y-4 pb-2" onSubmit={onSubmit}>
      <div>
        <Input
          placeholder="$"
          label="Currency label"
          {...register('currencyLabel')}
          error={errors.currencyLabel?.message}
        />
        <CurrencySigns onChange={(value) => setValue('currencyLabel', value)} />
      </div>
      <Button type="submit" className="w-full" isLoading={isPending}>
        Save
      </Button>
    </form>
  );
}
