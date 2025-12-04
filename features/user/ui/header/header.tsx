'use client';

import { useSession } from '@/lib/auth/auth-client';
import { Button } from '@/ui/primitives';
import React from 'react';
import { HeaderUserNav } from './header-user-nav';
import { routes } from '@/lib/utils';
import Link from 'next/link';
import { AnonHint } from './anon-hint';
import { AnimatePresence } from 'motion/react';
import { Logo } from '@/ui/domain';

export const Header: React.FC = () => {
  const { isAuthenticated, isPending } = useSession();

  return (
    <>
      <div className="w-full py-2">
        <div className="flex justify-between items-center min-h-9 px-2">
          <Link
            aria-label="Home"
            className="ml-2"
            href={isAuthenticated ? routes.currentMonth() : '/'}
          >
            <Logo />
          </Link>
          <AnimatePresence>
            {isAuthenticated && !isPending && <HeaderUserNav />}
            {!isAuthenticated && !isPending && (
              <Button size="sm" href={routes.sign()} variant="primary">
                Sign In
              </Button>
            )}
          </AnimatePresence>
        </div>
      </div>
      <AnonHint />
    </>
  );
};
