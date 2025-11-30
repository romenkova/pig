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
  size?: 'sm' | 'base';
  hasBorder?: boolean;
}

export const Card: React.FC<IProps> = ({
  children,
  title,
  className,
  size = 'base',
  hasBorder = true,
  ...props
}) => {
  return (
    <div
      {...props}
      className={cn(
        'rounded-xl bg-white border-primary-200 dark:border-primary-500',
        'dark:bg-neutral-800',
        'text-primary-900 dark:text-primary-200',
        size === 'base' && 'p-4',
        size === 'sm' && 'p-2',
        hasBorder && 'border',
        className
      )}
    >
      {title && <div className="text-2xl font-bold mb-4">{title}</div>}
      <div className="space-y-4 flex flex-col">{children}</div>
    </div>
  );
};
