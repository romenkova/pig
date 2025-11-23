'use client';

import { useSession } from '@/lib/auth/auth-client';
import { Button, Container, Hint } from '@/ui';
import React from 'react';
import { routes } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';

export const AnonHint: React.FC = () => {
  const { data, isPending } = useSession();
  const pathname = usePathname();

  const isVisible =
    pathname !== '/sign' && !isPending && !!data?.user?.isAnonymous;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="anon-hint"
          animate={{
            translateY: '-80px',
          }}
          exit={{
            translateY: '80px',
          }}
          className="fixed -bottom-16 w-full mx-auto"
          transition={{ type: 'spring', duration: 1 }}
        >
          <Container size="sm">
            <Hint className="flex justify-between" type="warn">
              <div>
                <p>You&apos;re not signed in yet.</p>
                <p>Data may be lost.</p>
              </div>
              <Link href={routes.sign()}>
                <Button size="sm">Sign in</Button>
              </Link>
            </Hint>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
