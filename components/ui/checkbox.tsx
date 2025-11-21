import { cn } from '@/lib/utils';
import { CheckIcon } from 'lucide-react';
import React, { ReactNode } from 'react';

interface IProps {
  id: string;
  children: ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  description?: ReactNode;
}

export const Checkbox: React.FC<IProps> = ({
  id,
  children,
  checked,
  onChange,
  description,
}) => {
  return (
    <div className="flex items-start space-x-2 shrink-0">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="peer hidden"
      />
      <div
        onClick={() => onChange?.(!checked)}
        className={cn(
          'shrink-0 border rounded-md border-neutral-100 cursor-pointer',
          'size-5 flex items-center justify-center text-white mt-1.5 transition-colors',
          checked ? 'bg-neutral-800' : 'bg-white dark:bg-neutral-800'
        )}
      >
        <CheckIcon
          className={cn(!checked && 'opacity-0', 'size-4 transition-opacity')}
        />
      </div>
      <label
        htmlFor={id}
        className="text-neutral-800 dark:text-neutral-100 cursor-pointer select-none"
      >
        <div className="font-medium">{children}</div>
        {description && (
          <div className="dark:text-neutral-500 text-neutral-700 text-sm">
            {description}
          </div>
        )}
      </label>
    </div>
  );
};
