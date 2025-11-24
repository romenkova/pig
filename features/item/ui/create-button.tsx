import { routes } from '@/lib/utils';
import { Button } from '@/ui';
import { CircleMinus, CirclePlus } from 'lucide-react';
import React from 'react';

export const CreateButton: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-2 my-4">
      <Button
        Icon={CirclePlus}
        href={routes.createItem('income')}
        className="w-full"
      >
        Add income
      </Button>
      <Button
        Icon={CircleMinus}
        href={routes.createItem('expense')}
        className="w-full"
      >
        Add expense
      </Button>
    </div>
  );
};
