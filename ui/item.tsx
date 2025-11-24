'use client';

import React from 'react';
import { ItemSelect } from '@/lib/db/types';
import { cn, routes } from '@/lib/utils';
import Link from 'next/link';
import { Card } from './card';
import { CategoryIcon } from './category-icon';
import { usePrefs } from '@/context/user-prefs-context';

export const Item: React.FC<ItemSelect> = ({
  amount,
  description,
  id,
  name,
  type,
  category,
}) => {
  const { currencyLabel } = usePrefs();

  const amountFormatted = new Intl.NumberFormat(
    Intl.DateTimeFormat().resolvedOptions().locale,
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  ).format(amount ?? 0);

  return (
    <Link className="block" scroll={false} href={routes.updateItem(id)}>
      <Card className="hover:shadow-md/5 transition-shadow">
        <div className="flex space-x-4 items-center">
          <div className="bg-primary-100 border  border-primary-200 text-primary-400 aspect-square p-2 flex items-center justify-center rounded-lg">
            <CategoryIcon
              strokeWidth={2.5}
              category={category}
              className="size-5"
            />
          </div>
          <div className="flex justify-between w-full items-center">
            <div>
              <div className="font-medium">{name}</div>
              {description && (
                <div className="text-sm text-primary-500">{description}</div>
              )}
            </div>
            <div
              className={cn(
                'font-medium',
                type === 'expense' ? 'text-red-500' : 'text-emerald-500'
              )}
            >
              {type === 'expense' ? '-' : '+'} {amountFormatted} {currencyLabel}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};
