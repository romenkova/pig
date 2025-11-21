'use client';
import React, { useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface IProps {
  children: React.ReactNode;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export const Drawer: React.FC<IProps> = ({
  children,
  isOpen,
  onOpenChange,
}) => {
  const onClose = useCallback(() => {
    setTimeout(() => {
      onOpenChange(false);
    }, 200);
  }, [onOpenChange]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-neutral-700/70 -bottom-10"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            style={{ zIndex: 100 }}
            onClick={onClose}
          />
          <motion.div
            dragDirectionLock
            animate={{ y: 2 }}
            className={cn(
              'fixed inset-x-0 z-50 max-w-md mx-auto -bottom-6',
              'bg-white shadow-2xl px-4 pt-4 rounded-t-[10px] max-h-[80vh] overflow-auto'
            )}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: -0.0001, bottom: 0.7 }}
            exit={{ y: '100%' }}
            initial={{ y: '100%' }}
            style={{ zIndex: 100 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onDragEnd={(_, info) => {
              if (
                (info.velocity.y > 500 ||
                  info.point.y > window.innerHeight * 0.75) &&
                info.offset.y > 100
              )
                onClose();
            }}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-neutral-300" />
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
