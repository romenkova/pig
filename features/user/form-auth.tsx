'use client';

import { useTransition } from 'react';
import { sendOtpAction } from './actions/send-otp-action';
import { Button, Input, toast } from '@/ui';

interface IProps {
  onSent: (email: string) => void;
}

export function AuthForm({ onSent }: IProps) {
  const [isSendPending, startSendTransition] = useTransition();

  async function handle(formData: FormData) {
    const res = await sendOtpAction(formData);
    if (res.ok) {
      toast.success('Email sent');
      onSent(res.email);
    }
  }

  return (
    <form
      action={(fd) => startSendTransition(() => handle(fd))}
      className="space-y-4 pb-4"
    >
      <Input
        type="email"
        name="email"
        label="Email"
        placeholder="email@email.com"
      />
      <Button type="submit" isLoading={isSendPending}>
        Send confirmation email
      </Button>
    </form>
  );
}
