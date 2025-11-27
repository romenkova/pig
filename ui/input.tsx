'use client';

import { cn } from '@/lib/utils';
import {
  EyeClosedIcon,
  EyeIcon,
  LoaderCircle,
  TriangleAlertIcon,
  XIcon,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';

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
  ...props
}) => {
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
    }
  };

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
        <input
          {...props}
          ref={props.ref ?? inputRef}
          disabled={disabled}
          type={innerType}
          onChange={(e) => {
            props.onChange?.(e);
            onChangeValue?.(e.target.value);
          }}
          className={cn(
            'min-w-10 rounded-xl px-3 py-1.5 block border border-neutral-200 dark:border-neutral-500',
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
            FinalIconLeft && 'pl-9',
            isLoading && 'pr-9'
          )}
        />
        {isLoading && (
          <LoaderCircle
            className={cn(
              'absolute right-2 size-4',
              isLoading && 'animate-spin'
            )}
          />
        )}
        {FinalIconRight && (
          <FinalIconRight
            className={cn(
              'absolute right-2 size-4 cursor-pointer',
              isLoading && 'animate-spin'
            )}
            onClick={() =>
              setInnerType((prev) =>
                prev === 'password' ? 'text' : 'password'
              )
            }
          />
        )}
        {isClearable && !isLoading && (
          <XIcon
            onClick={onClear}
            className={cn('absolute right-2 size-4 cursor-pointer')}
          />
        )}
      </div>
      {error && (
        <div className="text-sm text-red-800 dark:text-red-400 absolute">
          {error}
        </div>
      )}
    </div>
  );
};
