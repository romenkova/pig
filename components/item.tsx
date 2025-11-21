import React from 'react';
import { Card } from './ui/card';
import { IItem } from '@/lib/db/types';
import { cn } from '@/lib/utils';

export const Item: React.FC<IItem> = ({
  amount,
  description,
  id,
  name,
  type,
}) => {
  return (
    <Card key={id}>
      <div className="flex space-x-4 items-center cursor-pointer">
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
  );
};
