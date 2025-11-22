import React from 'react';
import { IItem } from '@/lib/db/types';
import { cn, routes } from '@/lib/utils';
import Link from 'next/link';

export const Item: React.FC<IItem> = ({
  amount,
  description,
  id,
  name,
  type,
}) => {
  return (
    <div className="flex space-x-4 items-center">
      <div className="flex justify-between w-full items-center">
        <div>
          <Link
            scroll={false}
            href={routes.updateItem(id)}
            className="font-bold hover:underline"
          >
            {name}
          </Link>
          {description && (
            <div className="text-sm text-primary-500">{description}</div>
          )}
        </div>
        <div
          className={cn(
            'font-semibold',
            type === 'expense' ? 'text-red-500' : 'text-green-500'
          )}
        >
          {type === 'expense' ? '-' : '+'} {amount} $
        </div>
      </div>
    </div>
  );
};
