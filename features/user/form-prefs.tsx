'use client';

import { useTransition } from 'react';
import { Button, Input, toast } from '@/ui';
import { usePrefs } from '@/context/user-prefs-context';
import { updateUserPrefsAction } from './actions/update-user-prefs';

export function PrefsForm() {
  const { currencyLabel, refetch } = usePrefs();
  const [isSavePending, startPrefsTransition] = useTransition();

  async function handle(formData: FormData) {
    const res = await updateUserPrefsAction(formData);

    if (res.ok) {
      toast.success('Saved');
      refetch();
    }
  }

  return (
    <form
      action={(fd) => startPrefsTransition(() => handle(fd))}
      className="space-y-4 pb-4"
    >
      <Input
        label="Currency label"
        name="currencyLabel"
        defaultValue={currencyLabel ?? ''}
      />
      <Button type="submit" isLoading={isSavePending}>
        Save
      </Button>
    </form>
  );
}
