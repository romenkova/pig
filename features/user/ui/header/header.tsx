'use client';

import { useSession } from '@/lib/auth/auth-client';
import { Button, Container, Logo } from '@/ui';
import React from 'react';
import { HeaderUserNav } from './header-user-nav';
import { routes } from '@/lib/utils';
import Link from 'next/link';
import { AnonHint } from './anon-hint';
import { AnimatePresence, motion } from 'motion/react';

export const Header: React.FC = () => {
  const { data, isPending } = useSession();
  const isAuthenticated = !!data?.session.id;

  return (
    <>
      <AnimatePresence>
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
            <Link href={isAuthenticated ? routes.currentMonth() : '/'}>
              <Logo />
            </Link>
            {isAuthenticated && !isPending && <HeaderUserNav />}
            {!isAuthenticated && !isPending && (
              <Link href={routes.sign()}>
                <Button size="sm" variant="primary">
                  Sign In
                </Button>
              </Link>
            )}
          </Container>
        </motion.div>
      </AnimatePresence>
      <AnonHint />
    </>
  );
};
