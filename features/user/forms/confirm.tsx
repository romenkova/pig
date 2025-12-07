'use client';

import { useTransition } from 'react';
import { Button, toast } from '@/ui/primitives';
import { useSession } from '@/lib/auth/auth-client';
import { routes } from '@/lib/utils';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { OtpInput } from '@/ui/domain';
import {
  confirmOtpSchema,
  ConfirmOtpSchemaType,
} from '../server/actions/confirm-otp/schema';
import { confirmOtpAction } from '../server/actions/confirm-otp/action';

export function ConfirmForm({ email = '' }) {
  const { user } = useSession();
  const [isConfirmPending, startConfirmTransition] = useTransition();

  const {
    handleSubmit,
    formState: { errors },
    setError,
    setValue,
    control,
  } = useForm<ConfirmOtpSchemaType>({
    resolver: zodResolver(confirmOtpSchema),
    defaultValues: { email, otp: '', anonUID: '' },
  });

  const onSubmit = handleSubmit((data) => {
    startConfirmTransition(async () => {
      const res = await confirmOtpAction(data);

      if (res.data?.status === 'ok') {
        toast.success('Code verified');
        window.location.href = routes.currentMonth();
      }

      if (res.validationErrors) {
        // TODO: need to handle email validation error
        res.validationErrors.forEach(({ fieldName, message }) => {
          setError(fieldName, { message });
        });
        return;
      }

      if (res.serverError) toast.error(res.serverError);
    });
  });

  return (
    <form
      onSubmit={(e) => {
        if (user?.isAnonymous) setValue('anonUID', user.id);
        onSubmit(e);
      }}
      className="space-y-4 pb-4"
    >
      <Controller
        control={control}
        name="otp"
        render={({ field: { onChange, value } }) => (
          <OtpInput
            value={value}
            onChange={onChange}
            error={errors.otp?.message}
          />
        )}
      />
      <Button type="submit" isLoading={isConfirmPending}>
        Confirm code
      </Button>
    </form>
  );
}
