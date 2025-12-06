'use client';

import { cn } from '@/lib/utils';
import { LoaderCircle, XIcon } from 'lucide-react';
import { useRef } from 'react';

type THTMLTextareaProps = React.DetailedHTMLProps<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
>;

interface IProps extends THTMLTextareaProps {
  onChangeValue?: (value: string) => void;
  className?: string;
  error?: string;
  isLoading?: boolean;
  label?: string;
  isClearable?: boolean;
}

export const Textarea: React.FC<IProps> = ({
  onChangeValue,
  className,
  error,
  isLoading,
  disabled,
  label,
  isClearable,
  ...props
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const onClear = () => {
    onChangeValue?.('');
    if (textareaRef.current) {
      textareaRef.current.value = '';
    }
  };

  return (
    <div>
      {label && (
        <label className="text-sm text-neutral-600 dark:text-neutral-400">
          {label}
        </label>
      )}
      <div className={cn('flex relative items-center', className)}>
        <textarea
          {...props}
          ref={textareaRef}
          disabled={disabled}
          onChange={(e) => {
            props.onChange?.(e);
            onChangeValue?.(e.target.value);
          }}
          className={cn(
            'rounded-xl px-3 py-1 block border border-neutral-200 dark:border-neutral-500',
            'w-full',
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
            isLoading && 'pr-9'
          )}
        />
        {isLoading && (
          <LoaderCircle
            className={cn(
              'absolute right-1 top-1 size-4',
              isLoading && 'animate-spin'
            )}
          />
        )}
        {isClearable && !isLoading && (
          <XIcon
            onClick={onClear}
            className={cn('absolute right-1 top-1 size-4 cursor-pointer')}
          />
        )}
      </div>
      {error && (
        <div className="text-sm text-red-800 dark:text-red-400">{error}</div>
      )}
    </div>
  );
};
