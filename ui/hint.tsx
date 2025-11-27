import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

type THTMLDivProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

type THintType = 'base' | 'warn' | 'error';

interface IProps extends THTMLDivProps {
  children: ReactNode;
  className?: string;
  type?: THintType;
}

export const Hint: React.FC<IProps> = ({
  children,
  className,
  type = 'base',
  ...props
}) => {
  return (
    <div
      {...props}
      className={cn(
        'rounded-xl px-3 py-2 text-sm',
        type === 'base' &&
          'bg-primary-50 dark:bg-primary-600 border border-primary-100',
        type === 'warn' &&
          'bg-amber-100 text-amber-950 dark:bg-amber-200 dark:text-amber-950 border border-amber-200',
        type === 'error' &&
          'bg-red-100 text-red-950 dark:bg-red-200 dark:text-red-950 border border-red-200',
        className
      )}
    >
      {children}
    </div>
  );
};
