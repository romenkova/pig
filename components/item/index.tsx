import React from 'react';
import { IItem } from '@/lib/db/types';
import { cn } from '@/lib/utils';
import { Card } from '../ui';
import Link from 'next/link';

export const Item: React.FC<IItem> = ({
  amount,
  description,
  id,
  name,
  type,
}) => {
  return (
    <Link href={`?id=${id}`} className="block">
      <Card key={id} className="hover:shadow-md/5 transition-shadow ">
        <div className="flex space-x-4 items-center">
          <div className="flex justify-between w-full items-center">
            <div>
              <div className="font-medium">{name}</div>
              <div className="text-sm text-primary-500">{description}</div>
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
      </Card>
    </Link>
  );
};
