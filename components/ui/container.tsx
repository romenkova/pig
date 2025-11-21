import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

type THTMLDivProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

type TSize = 'base' | 'sm' | 'lg' | 'xl';

interface IProps extends THTMLDivProps {
  children: ReactNode;
  className?: string;
  size?: TSize;
}

export const Container: React.FC<IProps> = ({
  children,
  className,
  size = 'base',
  ...props
}) => {
  return (
    <div
      {...props}
      className={cn(
        'mx-auto px-4 w-full',
        size === 'xl' && 'max-w-[1400px]',
        size === 'lg' && 'max-w-6xl',
        size === 'base' && 'max-w-4xl',
        size === 'sm' && 'max-w-md',
        className
      )}
    >
      {children}
    </div>
  );
};
