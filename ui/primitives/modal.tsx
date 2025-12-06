'use client';

import React, { useCallback, useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Container } from './container';
import { Button } from './button';
import { X } from 'lucide-react';

interface IProps {
  children: React.ReactNode;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
}

export const Modal: React.FC<IProps> = ({
  children,
  isOpen,
  onOpenChange,
  title,
}) => {
  const titleId = useId();

  const onClose = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };

    if (isOpen) document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn(
              'fixed inset-x-0 mx-auto',
              'grid place-items-center h-svh'
            )}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
          >
            {/* Backdrop */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-neutral-700/70 bottom-0 z-40"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              onClick={onClose}
            />
            {/* Modal */}
            <div
              className={cn(
                'sm:my-4 w-full sm:max-w-md h-svh sm:h-auto',
                'bg-white dark:bg-neutral-800 shadow-2xl sm:rounded-xl overflow-auto',
                'focus:outline-none z-50'
              )}
            >
              <Container
                className={cn(
                  'py-2 border-b border-primary-200 flex justify-between items-center space-x-2',
                  'bg-primary-100 sticky top-0 z-50'
                )}
              >
                <h2 id={titleId} className="text-lg font-bold">
                  {title}
                </h2>
                <Button onClick={onClose} size="sm" variant="ghost" Icon={X} />
              </Container>
              <Container className="py-4">{children}</Container>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
