'use client';

import { useState, useTransition } from 'react';
import { Button, OtpInput, toast } from '@/ui';
import { confirmOtpAction } from './actions/confirm-otp-action';
import { useSession } from '@/lib/auth/auth-client';
import { routes } from '@/lib/utils';

export function ConfirmForm({ email = '' }) {
  const { data } = useSession();
  const [isConfirmPending, startConfirmTransition] = useTransition();
  const [otp, setOtp] = useState('');

  async function handle(formData: FormData) {
    if (data?.user.isAnonymous) formData.set('uid', data?.user.id ?? '');

    formData.set('email', email);
    formData.set('otp', otp);

    const res = await confirmOtpAction(formData);

    if (res.ok) {
      toast.success('Code verified');
      window.location.href = routes.currentMonth();
    }
  }

  return (
    <form
      action={(fd) => startConfirmTransition(() => handle(fd))}
      className="space-y-4 pb-4"
    >
      <OtpInput value={otp} onChange={setOtp} />
      <Button type="submit" isLoading={isConfirmPending}>
        Confirm code
      </Button>
    </form>
  );
}
