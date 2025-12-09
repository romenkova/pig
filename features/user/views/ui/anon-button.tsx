'use client';

import { createDemoItemsAction } from '@/features/item/server/actions/create-demo-items';
import { authClient } from '@/lib/auth/auth-client';
import { routes } from '@/lib/utils';
import { Button, toast } from '@/ui/primitives';
import { useState } from 'react';
import { createDemoPrefsAction } from '../../server/actions/create-demo-prefs';

export default function AnonButton() {
  const [isLoading, setIsLoading] = useState(false);

  const onInitAnonSession = async () => {
    setIsLoading(true);
    try {
      await authClient.signIn.anonymous();
      await createDemoItemsAction();
      await createDemoPrefsAction();
      window.location.href = routes.currentMonth();
    } catch {
      toast.error('Can not create session');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      isLoading={isLoading}
      variant="ghost"
      className="w-full"
      onClick={onInitAnonSession}
    >
      See demo
    </Button>
  );
}
