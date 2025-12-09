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
  Buttons?: ReactNode;
}

export const Card: React.FC<IProps> = ({
  children,
  title,
  className,
  size = 'base',
  hasBorder = true,
  titleSize,
  Buttons,
  ...props
}) => {
  return (
    <div
      {...props}
      className={cn(
        'rounded-xl bg-white border-primary-200 overflow-hidden',
        'dark:border-primary-600 dark:bg-neutral-800',
        'text-primary-900 dark:text-primary-200',
        size === 'base' && 'p-4',
        size === 'sm' && 'p-2',
        size === 'none' && 'px-0 py-4',
        hasBorder && 'border',
        className
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between',
          titleSize === 'sm' && 'text-xl mb-2',
          titleSize === 'sm' && 'mb-2',
          size === 'none' && 'px-4'
        )}
      >
        {title && (
          <div
            className={cn(
              'font-bold',
              titleSize === 'sm' ? 'text-xl' : 'text-2xl'
            )}
          >
            {title}
          </div>
        )}
        {Buttons}
      </div>
      <div>{children}</div>
    </div>
  );
};
