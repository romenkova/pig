import { cn } from '@/lib/utils';
import React, { ReactNode } from 'react';

type THTMLDivProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

interface IProps extends THTMLDivProps {
  children: ReactNode;
  title?: string;
  className?: string;
  size?: 'sm' | 'base' | 'none';
  titleSize?: 'sm';
  hasBorder?: boolean;
}

export const Card: React.FC<IProps> = ({
  children,
  title,
  className,
  size = 'base',
  hasBorder = true,
  titleSize,
  ...props
}) => {
  return (
    <div
      {...props}
      className={cn(
        'rounded-xl bg-white border-primary-200 dark:border-primary-500 overflow-hidden',
        'dark:bg-neutral-800',
        'text-primary-900 dark:text-primary-200',
        size === 'base' && 'p-4',
        size === 'sm' && 'p-2',
        size === 'none' && 'px-0 py-4',
        hasBorder && 'border',
        className
      )}
    >
      {title && (
        <div
          className={cn(
            'text-2xl font-bold mb-4',
            titleSize === 'sm' && 'text-xl mb-0',
            size === 'none' && 'px-4'
          )}
        >
          {title}
        </div>
      )}
      <div className="space-y-4 flex flex-col">{children}</div>
    </div>
  );
};
