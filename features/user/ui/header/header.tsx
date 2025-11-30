'use client';

import { useSession } from '@/lib/auth/auth-client';
import { Button, Container } from '@/ui/primitives';
import React from 'react';
import { HeaderUserNav } from './header-user-nav';
import { routes } from '@/lib/utils';
import Link from 'next/link';
import { AnonHint } from './anon-hint';
import { AnimatePresence, motion } from 'motion/react';
import { Logo } from '@/ui/domain';

export const Header: React.FC = () => {
  const { isAuthenticated, isPending } = useSession();

  return (
    <>
      <motion.div
        key="header-nav"
        animate={{
          translateY: '0px',
        }}
        initial={{
          translateY: '-80px',
        }}
        transition={{ type: 'spring', duration: 1 }}
        className="w-full py-2 bg-white border-b border-primary-200"
      >
        <Container className="flex justify-between items-center min-h-9">
          <Link
            aria-label="Home"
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
        </Container>
      </motion.div>
      <AnonHint />
    </>
  );
};
