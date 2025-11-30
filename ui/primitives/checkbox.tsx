import { cn } from '@/lib/utils';
import { CheckIcon } from 'lucide-react';
import React, { ReactNode } from 'react';

interface IProps {
  id: string;
  children: ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  description?: ReactNode;
  disabled?: boolean;
}

export const Checkbox: React.FC<IProps> = ({
  id,
  children,
  checked = false,
  onChange,
  description,
  disabled = false,
}) => {
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;

  const handleToggle = () => {
    if (!disabled) {
      onChange?.(!checked);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <div className="flex items-start space-x-2 shrink-0">
      <div
        role="checkbox"
        tabIndex={disabled ? -1 : 0}
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={description ? descriptionId : undefined}
        aria-disabled={disabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={cn(
          'shrink-0 border rounded-md border-neutral-100 cursor-pointer',
          'size-5 flex items-center justify-center text-white mt-1.5 transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-500',
          checked ? 'bg-neutral-800' : 'bg-white dark:bg-neutral-800',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <CheckIcon
          className={cn(!checked && 'opacity-0', 'size-4 transition-opacity')}
          aria-hidden="true"
        />
      </div>
      <div>
        <label
          id={labelId}
          htmlFor={id}
          onClick={handleToggle}
          className={cn(
            'text-neutral-800 dark:text-neutral-100 cursor-pointer select-none font-medium',
            disabled && 'cursor-not-allowed'
          )}
        >
          {children}
        </label>
        {description && (
          <div
            id={descriptionId}
            className="dark:text-neutral-500 text-neutral-700 text-sm"
          >
            {description}
          </div>
        )}
      </div>
    </div>
  );
};
