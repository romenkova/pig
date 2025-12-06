'use client';

import { cn } from '@/lib/utils';
import {
  EyeClosedIcon,
  EyeIcon,
  LoaderCircle,
  TriangleAlertIcon,
  XIcon,
} from 'lucide-react';
import { useId, useMemo, useRef, useState } from 'react';
import { ErrorText } from './error-text';

type THTMLInputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
>;

interface IProps extends THTMLInputProps {
  onChangeValue?: (value: string) => void;
  Icon?: React.FC<{ className?: string }>;
  className?: string;
  error?: string | boolean;
  isLoading?: boolean;
  label?: string;
  isClearable?: boolean;
  hasEye?: boolean;
}

export const Input: React.FC<IProps> = ({
  onChangeValue,
  Icon,
  className,
  error,
  isLoading,
  disabled,
  label,
  isClearable,
  type,
  hasEye,
  id: providedId,
  ...props
}) => {
  const generatedId = useId();
  const inputId = providedId || generatedId;
  const errorId = `${inputId}-error`;

  const inputRef = useRef<HTMLInputElement>(null);
  const [innerType, setInnerType] = useState(type);

  const FinalIconLeft = useMemo(() => {
    if (!Icon) return null;
    return error ? TriangleAlertIcon : Icon;
  }, [Icon, error]);

  const FinalIconRight = useMemo(() => {
    if (!hasEye) return null;
    return innerType === 'password' ? EyeClosedIcon : EyeIcon;
  }, [hasEye, innerType]);

  const onClear = () => {
    onChangeValue?.('');
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
  };

  const togglePasswordVisibility = () => {
    setInnerType((prev) => (prev === 'password' ? 'text' : 'password'));
  };

  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm text-neutral-600 dark:text-neutral-400 block mb-1"
        >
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
            aria-hidden="true"
          />
        )}
        <input
          {...props}
          id={inputId}
          ref={props.ref ?? inputRef}
          disabled={disabled}
          type={innerType}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => {
            props.onChange?.(e);
            onChangeValue?.(e.target.value);
          }}
          className={cn(
            'min-w-10 rounded-xl px-3 py-1.5 block border border-neutral-200',
            'dark:border-neutral-500 dark:text-neutral-100',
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
            FinalIconLeft && 'pl-9',
            isLoading && 'pr-9'
          )}
        />
        {isLoading && (
          <LoaderCircle
            className={cn('absolute right-2 size-4 animate-spin')}
            aria-hidden="true"
          />
        )}
        {FinalIconRight && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-2 p-0 bg-transparent border-none cursor-pointer"
            aria-label={
              innerType === 'password' ? 'Show password' : 'Hide password'
            }
          >
            <FinalIconRight className="size-4" aria-hidden="true" />
          </button>
        )}
        {isClearable && !isLoading && !FinalIconRight && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-2 p-0 bg-transparent border-none cursor-pointer"
            aria-label="Clear input"
          >
            <XIcon className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
      {error && typeof error === 'string' && (
        <ErrorText id={errorId} role="alert" className="mt-1">
          {error}
        </ErrorText>
      )}
    </div>
  );
};
