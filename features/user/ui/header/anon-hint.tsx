'use client';

import { useSession } from '@/lib/auth/auth-client';
import { Button, Container, Hint } from '@/ui';
import React from 'react';
import { routes } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';

export const AnonHint: React.FC = () => {
  const { data, isPending } = useSession();
  const pathname = usePathname();

  const isVisible =
    pathname !== '/sign' && !isPending && !!data?.user?.isAnonymous;

  if (!isVisible) return null;

  return (
    <>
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
            <Hint className="flex justify-between items-center" type="warn">
              <div>
                <p className="font-medium text-base">
                  You&apos;re in demo session
                </p>
                <p>Sign in, if you want to keep your data.</p>
              </div>
              <Link href={routes.sign()}>
                <Button size="sm">Sign in</Button>
              </Link>
            </Hint>
          </Container>
        </motion.div>
      )}
    </>
  );
};
