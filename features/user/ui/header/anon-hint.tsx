'use client';

import { useSession } from '@/lib/auth/auth-client';
import { Button, Container, Hint } from '@/ui/primitives';
import React from 'react';
import { routes } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export const AnonHint: React.FC = () => {
  const { user, isPending } = useSession();
  const pathname = usePathname();

  const isVisible = pathname !== '/sign' && !isPending && !!user?.isAnonymous;

  if (!isVisible) return null;

  return (
    <div key="anon-hint" className="fixed bottom-4 w-full mx-auto z-50">
      <Container size="sm">
        <Hint className="flex justify-between items-center" type="warn">
          <div>
            <p className="font-medium text-base">You&apos;re in demo session</p>
            <p>Sign in, if you want to keep your data.</p>
          </div>
          <Button href={routes.sign()} size="sm">
            Sign in
          </Button>
        </Hint>
      </Container>
    </div>
  );
};
