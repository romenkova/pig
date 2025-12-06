import { cn } from '@/lib/utils';
import React from 'react';

type THTMLDivProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

export const ErrorText: React.FC<THTMLDivProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={cn('text-sm text-red-800 dark:text-red-400', className)}
      {...props}
    >
      {children}
    </div>
  );
};
