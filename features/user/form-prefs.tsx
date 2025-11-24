'use client';

import { useRef, useTransition } from 'react';
import { Button, Input, toast } from '@/ui';
import { usePrefs } from '@/context/user-prefs-context';
import { updateUserPrefsAction } from './actions/update-user-prefs';
import { CurrencySigns } from './ui/currency-signs';

export function PrefsForm() {
  const { currencyLabel, refetch } = usePrefs();
  const [isSavePending, startPrefsTransition] = useTransition();

  const inputRef = useRef<HTMLInputElement>(null);

  async function handle(formData: FormData) {
    const res = await updateUserPrefsAction(formData);

    if (res.ok) {
      await refetch();
      toast.success('Saved');
    }
  }

  return (
    <form
      action={(fd) => startPrefsTransition(() => handle(fd))}
      className="space-y-4 pb-4"
    >
      <div>
        <Input
          placeholder="$"
          ref={inputRef}
          label="Currency label"
          name="currencyLabel"
          defaultValue={currencyLabel ?? ''}
        />
        <CurrencySigns inputRef={inputRef} />
      </div>
      <Button type="submit" className="w-full" isLoading={isSavePending}>
        Save
      </Button>
    </form>
  );
}
