'use client';

import { cn } from '@/lib/utils';
import { ChevronDown, LoaderCircle, TriangleAlertIcon } from 'lucide-react';
import { useMemo, useRef } from 'react';
import { ErrorText } from './error-text';

type THTMLSelectProps = React.DetailedHTMLProps<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  HTMLSelectElement
>;

interface IProps extends THTMLSelectProps {
  onChangeValue?: (value: string) => void;
  Icon?: React.FC<{ className?: string }>;
  className?: string;
  error?: string | boolean;
  isLoading?: boolean;
  label?: string;
  isClearable?: boolean;
}

export const Select: React.FC<IProps> = ({
  onChangeValue,
  Icon,
  className,
  error,
  isLoading,
  disabled,
  label,
  isClearable,
  children,
  ...props
}) => {
  const selectRef = useRef<HTMLSelectElement>(null);

  const FinalIconLeft = useMemo(() => {
    if (!Icon) return null;
    return error ? TriangleAlertIcon : Icon;
  }, [Icon, error]);

  return (
    <div className={className}>
      {label && (
        <label className="text-sm text-neutral-600 dark:text-neutral-400">
          {label}
        </label>
      )}
      <div className={cn('flex relative items-center')}>
        {FinalIconLeft && (
          <FinalIconLeft
            className={cn(
              'absolute left-2 size-5',
              error && 'text-red-800 dark:text-red-400'
            )}
          />
        )}
        <select
          {...props}
          ref={selectRef}
          disabled={disabled}
          onChange={(e) => {
            props.onChange?.(e);
            onChangeValue?.(e.target.value);
          }}
          className={cn(
            'rounded-xl px-3 py-1.5 block border border-neutral-200',
            'dark:border-neutral-500 dark:text-neutral-100',
            'w-full appearance-none',
            !disabled &&
              error &&
              cn(
                'border-red-50 bg-red-50 outline-red-200',
                'dark:border-red-400 dark:bg-neutral-800 dark:outline-red-800'
              ),
            !disabled &&
              !error &&
              'bg-white dark:bg-neutral-800 outline-neutral-800 dark:outline-neutral-200',
            disabled && 'bg-neutral-50 dark:bg-neutral-600 opacity-50',
            FinalIconLeft && 'pl-9',
            (isLoading || isClearable) && 'pr-9'
          )}
        >
          {children}
        </select>
        {isLoading && (
          <LoaderCircle
            className={cn(
              'absolute right-2 size-4 animate-spin dark:text-neutral-100'
            )}
          />
        )}
        {!isLoading && (
          <ChevronDown
            className={cn(
              'absolute right-2 size-4 pointer-events-none dark:text-neutral-100'
            )}
          />
        )}
      </div>
      {error && typeof error === 'string' && <ErrorText>{error}</ErrorText>}
    </div>
  );
};
