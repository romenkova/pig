'use client';

import { useTransition } from 'react';
import { Button, Input, toast } from '@/ui';
import { confirmOtpAction } from './actions/confirm-otp-action';

export function ConfirmForm({ email = '' }) {
  const [isConfirmPending, startConfirmTransition] = useTransition();

  async function handle(formData: FormData) {
    formData.set('email', email);
    const res = await confirmOtpAction(formData);
    if (res.ok) {
      toast.success('Code verified');
      window.location.href = '/';
    }
  }

  return (
    <form
      action={(fd) => startConfirmTransition(() => handle(fd))}
      className="space-y-4 pb-4"
    >
      <Input type="otp" name="otp" label="Code" placeholder="12345" />
      <Button type="submit" isLoading={isConfirmPending}>
        Confirm code
      </Button>
    </form>
  );
}
