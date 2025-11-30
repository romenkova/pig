'use client';

import { signOut } from '@/lib/auth/auth-client';
import { Button } from '@/ui/primitives';
import React from 'react';

export const LogOutButton: React.FC = () => {
  return (
    <Button
      className="w-full"
      variant="white"
      onClick={async () => {
        await signOut();
        window.location.href = '/';
      }}
    >
      Log out
    </Button>
  );
};
