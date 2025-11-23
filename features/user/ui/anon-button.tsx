'use client';
import { authClient } from '@/lib/auth/auth-client';
import { routes } from '@/lib/utils';
import { Button } from '@/ui';
import { useState } from 'react';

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
