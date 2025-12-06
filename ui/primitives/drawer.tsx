'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface IProps {
  children: React.ReactNode;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
}

export const Drawer: React.FC<IProps> = ({
  children,
  isOpen,
  onOpenChange,
  title,
}) => {
  const titleId = useId();
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const onClose = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      setTimeout(() => {
        drawerRef.current?.focus();
      }, 100);
    } else if (previousActiveElement.current) {
      previousActiveElement.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-neutral-700/70 bottom-0"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            style={{ zIndex: 100 }}
            onClick={onClose}
          />
          {/* Drawer */}
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            tabIndex={-1}
            dragDirectionLock
            animate={{ y: isClosing ? '100%' : 0 }}
            className={cn(
              'fixed inset-x-0 z-50 max-w-md mx-auto bottom-0 pb-6',
              'bg-white shadow-2xl px-4 pt-4 rounded-t-[10px] max-h-[95vh] overflow-auto',
              'focus:outline-none',
              'dark:bg-neutral-800'
            )}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: -0.0001, bottom: 0.7 }}
            exit={{ y: '100%' }}
            onAnimationComplete={() => setIsClosing(false)}
            initial={{ y: '100%' }}
            style={{ zIndex: 101 }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            onDragEnd={(_, info) => {
              if (
                (info.velocity.y > 500 ||
                  info.point.y > window.innerHeight * 0.75) &&
                info.offset.y > 100
              ) {
                setIsClosing(true);
                onClose();
              }
            }}
          >
            {/* Drag handle */}
            <div
              className="mx-auto mb-4 h-1 w-10 rounded-full bg-neutral-300"
              aria-hidden="true"
            />
            {title && (
              <h2 id={titleId} className="sr-only">
                {title}
              </h2>
            )}
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
