import { ItemSelect } from '@/lib/db/types';
import { cn } from '@/lib/utils';
import React from 'react';

interface IProps {
  category: ItemSelect['category'];
}

export const Category: React.FC<IProps> = ({ category }) => {
  if (category === 'other') return null;

  return (
    <span
      className={cn(
        'text-xs text-nowrap py-0.5 px-2 rounded-lg bg-neutral-100 text-neutral-600',
        'dark:bg-neutral-800 dark:text-neutral-400'
      )}
    >
      {category}
    </span>
  );
};
