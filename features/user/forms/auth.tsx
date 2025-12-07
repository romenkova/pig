'use client';

import { useTransition } from 'react';
import { Button, Input, toast } from '@/ui/primitives';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { sendOtpAction } from '../server/actions/send-otp/action';
import {
  sendOtpSchema,
  SendOtpSchemaType,
} from '../server/actions/send-otp/schema';

interface IProps {
  onSent: (email: string) => void;
}

export function AuthForm({ onSent }: IProps) {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<SendOtpSchemaType>({
    resolver: zodResolver(sendOtpSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = handleSubmit(async (data) => {
    startTransition(async () => {
      const res = await sendOtpAction(data);

      if (res.data?.status === 'ok') {
        onSent(data.email);
        toast.success('Email is sent');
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
    <form className="space-y-4 pb-4" onSubmit={onSubmit}>
      <Input
        type="email"
        label="Email"
        placeholder="email@email.com"
        error={errors.email?.message}
        {...register('email')}
      />
      <Button type="submit" isLoading={isPending}>
        Send confirmation email
      </Button>
    </form>
  );
}
