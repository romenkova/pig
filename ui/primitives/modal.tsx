'use client';

import React, { useCallback, useEffect, useId, useState } from 'react';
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
  const [isVisible, setIsVisible] = useState(isOpen);

  useEffect(() => {
    setIsVisible(isOpen);
  }, [isOpen]);

  const onClose = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => {
      onOpenChange(false);
    }, 100);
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

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      tabIndex={-1}
      className={cn(
        'fixed inset-x-0 mx-auto',
        'grid place-items-center h-svh',
        'transition-opacity duration-200 ease-out',
        isVisible ? 'opacity-100' : 'opacity-0'
      )}
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          'fixed inset-0 bg-neutral-700/70 dark:bg-neutral-900/70 bottom-0 z-40',
          'transition-opacity duration-200 ease-out'
        )}
      />
      {/* Modal */}
      <div
        className={cn(
          'sm:my-4 w-full sm:max-w-md h-svh sm:h-auto',
          'bg-white dark:bg-neutral-800 shadow-2xl sm:rounded-2xl overflow-auto',
          'focus:outline-none z-50',
          'transition-all duration-200 ease-out'
        )}
      >
        <Container
          className={cn(
            'py-2 border-b border-neutral-200 dark:border-neutral-600  flex justify-between items-center space-x-2',
            'bg-neutral-100 dark:bg-neutral-800 sticky top-0 z-50'
          )}
        >
          <h2 id={titleId} className="text-lg font-bold dark:text-neutral-50">
            {title}
          </h2>
          <Button onClick={onClose} size="sm" variant="ghost" Icon={X} />
        </Container>
        <Container className="py-4">{children}</Container>
      </div>
    </div>
  );
};
