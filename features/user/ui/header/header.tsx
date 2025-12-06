'use client';

import React from 'react';
import { HeaderUserNav } from './header-user-nav';
import { routes } from '@/lib/utils';
import Link from 'next/link';
import { AnonHint } from './anon-hint';
import { AnimatePresence } from 'motion/react';
import { Logo } from '@/ui/domain';

export const Header: React.FC = () => {
  return (
    <>
      <div className="w-full py-2">
        <div className="flex justify-between items-center min-h-9 px-2">
          <Link aria-label="Home" className="ml-2" href={routes.currentMonth()}>
            <Logo />
          </Link>
          <AnimatePresence>
            <HeaderUserNav />
          </AnimatePresence>
        </div>
      </div>
      <AnonHint />
    </>
  );
};
