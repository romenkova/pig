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
        'text-xs text-nowrap py-0.5 px-2 rounded-lg bg-primary-100 text-primary-600',
        'dark:bg-primary-800 dark:text-primary-400'
      )}
    >
      {category}
    </span>
  );
};
