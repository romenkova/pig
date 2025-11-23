'use client';
import { authClient } from '@/lib/auth/auth-client';
import { routes } from '@/lib/utils';
import { Button } from '@/ui';

export default function AnonButton() {
  return (
    <Button
      onClick={async () => {
        await authClient.signIn.anonymous();
        window.location.href = routes.currentMonth();
      }}
    >
      See demo
    </Button>
  );
}
