import { type ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type TVariant = 'primary' | 'secondary' | 'red' | 'ghost' | 'white' | 'dashed';
type TSize = 'base' | 'sm';
type THTMLButtonProps = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

export interface IProps extends THTMLButtonProps {
  children?: ReactNode;
  className?: string;
  variant?: TVariant;
  size?: TSize;
  onClick?: () => void;
  isLoading?: boolean;
  Icon?: React.FC<{ className?: string }>;
  href?: string;
  scroll?: boolean;
}

const variantColorsClasses: Record<TVariant, string> = {
  primary: cn(
    'bg-primary-800 hover:bg-primary-950 text-primary-50 border border-primary-950',
    'dark:bg-primary-200 dark:hover:bg-primary-300 dark:text-primary-950'
  ),
  secondary: cn(
    'bg-primary-100 hover:bg-primary-200 border border-primary-200 dark:border-primary-500 text-primary-950',
    'dark:bg-primary-600 dark:hover:bg-primary-500 dark:text-primary-100'
  ),
  white: cn(
    'bg-white hover:bg-neutral-100 border border-neutral-200 dark:border-neutral-700 text-neutral-950',
    'dark:bg-neutral-900 dark:hover:bg-neutral-500 dark:text-neutral-100'
  ),
  dashed: cn(
    'hover:bg-white text-neutral-500 border-2 border-dashed border-neutral-200 dark:border-neutral-500',
    'dark:bg-neutral-600 dark:hover:bg-neutral-500 dark:text-neutral-100'
  ),
  ghost: cn(
    'text-neutral-950 hover:bg-neutral-100 border border-transparent',
    'dark:hover:bg-neutral-500 dark:text-neutral-100'
  ),
  red: cn(
    'bg-red-50 hover:bg-red-200 text-red-800 border border-red-100 dark:border-red-300',
    'dark:bg-red-300 dark:hover:bg-red-200 dark:text-red-950'
  ),
};

const sizeClasses: Record<TSize, string> = {
  base: 'cursor-pointer px-3 py-2 rounded-xl text-base',
  sm: 'cursor-pointer py-1 px-2 rounded-lg text-sm',
};

const iconSizeClasses: Record<TSize, string> = {
  base: 'size-5',
  sm: 'size-4.5',
};

export const Button: React.FC<IProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'base',
  onClick,
  disabled,
  isLoading,
  Icon,
  type = 'button',
  href,
  scroll = true,
  ...props
}) => {
  const classNames = cn(
    'text-nowrap',
    sizeClasses[size],
    variantColorsClasses[variant],
    disabled && 'opacity-50 pointer-events-none',
    'transition-all relative flex justify-center items-center cursor-pointer',
    size === 'sm' && !children && 'px-1',
    className
  );

  const innerComponents = (
    <>
      {Icon && (
        <Icon
          className={cn(children && 'mr-2', iconSizeClasses[size])}
          aria-hidden="true"
        />
      )}
      {isLoading && (
        <>
          <LoaderCircle
            className={cn('absolute animate-spin', iconSizeClasses[size])}
            aria-hidden="true"
          />
          <span className="sr-only">Loading...</span>
        </>
      )}
      <span className={cn(isLoading && 'opacity-0')}>{children}</span>
    </>
  );

  if (href)
    return (
      <Link
        href={href}
        className={classNames}
        onClick={disabled || isLoading ? undefined : onClick}
        aria-label={props['aria-label']}
        scroll={!!scroll}
      >
        {innerComponents}
      </Link>
    );

  return (
    <button
      {...props}
      type={type}
      className={classNames}
      onClick={isLoading ? undefined : onClick}
      disabled={disabled || isLoading}
    >
      {innerComponents}
    </button>
  );
};
