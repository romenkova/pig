import React from 'react';
import { cn } from '@/lib/utils';
import { Card } from '../primitives/card';

export const ItemPlaceholder: React.FC = ({}) => {
  return (
    <Card size="sm" hasBorder={false}>
      <div className="flex space-x-4 items-center py-0.5">
        <div className="bg-primary-100 border border-primary-100 text-primary-400 aspect-square p-2 flex items-center justify-center rounded-xl">
          <div className="size-5" />
        </div>
        <div className="flex justify-between w-full items-center">
          <div className="space-y-2">
            <div className="font-medium bg-primary-100 rounded w-32 h-3"></div>
            <div className="text-sm bg-primary-100 rounded w-16 h-2"></div>
          </div>
          <div
            className={cn('font-medium bg-primary-100 rounded w-12 h-4')}
          ></div>
        </div>
      </div>
    </Card>
  );
};
