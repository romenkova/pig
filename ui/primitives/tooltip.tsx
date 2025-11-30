'use client';

import React, { ReactNode, useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface IProps {
  children: ReactNode;
  text: string;
  className?: string;
}

export const Tooltip: React.FC<IProps> = ({ children, text, className }) => {
  const [isShown, setIsShown] = useState(false);
  const tooltipId = useId();

  const showTooltip = () => setIsShown(true);
  const hideTooltip = () => setIsShown(false);

  return (
    <div
      className={cn(
        'flex items-center justify-center relative cursor-pointer',
        className
      )}
    >
      <motion.div
        className="w-full"
        onHoverStart={showTooltip}
        onHoverEnd={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        aria-describedby={isShown ? tooltipId : undefined}
      >
        {children}
      </motion.div>
      <AnimatePresence>
        {isShown && (
          <motion.div
            id={tooltipId}
            role="tooltip"
            aria-hidden={!isShown}
            key="tooltip"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              translateY: '10px',
              transition: { delay: 0.5, duration: 0.3 },
            }}
            exit={{
              translateY: '-10px',
              opacity: 0,
              transition: { delay: 0, duration: 0.15 },
            }}
            className="z-50 -bottom-6 bg-primary-900/80 text-white shadow p-1 px-2 absolute text-xs rounded text-nowrap pointer-events-none"
          >
            {text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
