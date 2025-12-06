import React from 'react';
import { cn } from '@/lib/utils';

export const ItemPlaceholder: React.FC = () => {
  return (
    <div className="flex items-center py-2">
      <div className="flex justify-between w-full items-center">
        <div className="space-y-2">
          <div className="font-medium bg-primary-100 dark:bg-primary-600 rounded w-32 h-3"></div>
          <div className="text-sm bg-primary-100 dark:bg-primary-600 rounded w-16 h-2"></div>
        </div>
        <div
          className={cn(
            'font-medium bg-primary-100 dark:bg-primary-600 rounded w-12 h-4'
          )}
        ></div>
      </div>
    </div>
  );
};
