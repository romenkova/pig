'use client';

import { signOut } from '@/lib/auth/auth-client';
import { Button } from '@/ui';
import { useRouter } from 'next/navigation';
import React from 'react';

export const LogOutButton: React.FC = () => {
  const router = useRouter();

  return (
    <Button
      variant="secondary"
      onClick={async () => {
        await signOut();
        router.refresh();
      }}
    >
      Log out
    </Button>
  );
};
