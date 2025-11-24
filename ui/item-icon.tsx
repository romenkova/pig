'use client';

import React from 'react';
import { ItemSelect } from '@/lib/db/types';
import { cn } from '@/lib/utils';
import { CategoryIcon } from './category-icon';

export const ItemIcon: React.FC<Pick<ItemSelect, 'type' | 'category'>> = ({
  type,
  category,
}) => {
  return (
    <div
      className={cn(
        ' border aspect-square p-2 flex items-center justify-center rounded-xl',
        type === 'income' && 'bg-green-50 text-[#6ea37f] border-green-800/10',
        type === 'expense' && 'bg-red-50 text-[#c7706f] border-red-800/10'
      )}
    >
      <CategoryIcon strokeWidth={2.5} category={category} className="size-5" />
    </div>
  );
};
