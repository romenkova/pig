'use client';
import { createDemoItemsAction } from '@/features/item/actions/create-demo-items';
import { authClient } from '@/lib/auth/auth-client';
import { routes } from '@/lib/utils';
import { Button } from '@/ui';
import { useState } from 'react';
import { createDemoPrefsAction } from '../actions/create-demo-prefs';

export default function AnonButton() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Button
      isLoading={isLoading}
      variant="ghost"
      className="w-full"
      onClick={async () => {
        setIsLoading(true);
        try {
          await authClient.signIn.anonymous();
          await createDemoItemsAction();
          await createDemoPrefsAction();
          window.location.href = routes.currentMonth();
        } finally {
          setIsLoading(false);
        }
      }}
    >
      See demo
    </Button>
  );
}
