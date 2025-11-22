'use client';

import { cn } from '@/lib/utils';
import { useRef } from 'react';

type THTMLInputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
>;

interface IProps extends THTMLInputProps {
  onChangeValue?: (value: string) => void;
  Icon?: React.FC<{ className?: string }>;
  className?: string;
  error?: string;
  isLoading?: boolean;
  label?: string;
  isClearable?: boolean;
  hasEye?: boolean;
}

export const BaseInput: React.FC<IProps> = ({
  className,
  error,
  disabled,
  ...props
}) => {
  return (
    <input
      {...props}
      disabled={disabled}
      className={cn(
        'min-w-10 rounded-lg px-3 py-1.5 block border border-neutral-200 dark:border-neutral-500',
        'w-full',
        !disabled &&
          error &&
          cn(
            'border-red-50 bg-red-50 outline-red-200',
            'dark:border-red-400 dark:bg-neutral-800 dark:outline-red-800'
          ),
        !disabled &&
          !error &&
          'bg-white dark:bg-neutral-800 outline-neutral-800 dark:outline-neutral-50',
        disabled && 'bg-neutral-50 dark:bg-neutral-600 opacity-50',
        className
      )}
    />
  );
};
