'use client';

import React from 'react';
import { routes } from '@/lib/utils';
import Link from 'next/link';
import { AnonHint } from './anon-hint';
import { Logo } from '@/ui/domain';
import { Button } from '@/ui/primitives';
import { Settings } from 'lucide-react';
import { DarkModeSwitcher } from './dark-mode-switcher';

export const Header: React.FC = () => {
  return (
    <>
      <div className="w-full py-2">
        <div className="flex justify-between items-center min-h-9 px-2">
          <Link aria-label="Home" className="ml-2" href={routes.currentMonth()}>
            <Logo />
          </Link>
          <div className="flex space-x-1">
            <DarkModeSwitcher />
            <Button
              aria-label="Settings"
              href={routes.settings()}
              variant="ghost"
              Icon={Settings}
            />
          </div>
        </div>
      </div>
      <AnonHint />
    </>
  );
};
