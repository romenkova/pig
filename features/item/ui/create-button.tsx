import { routes } from '@/lib/utils';
import { Button } from '@/ui/primitives';
import { CircleMinus, CirclePlus } from 'lucide-react';
import React from 'react';

export const CreateButton: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-2 my-4">
      <Button Icon={CirclePlus} href={routes.createItem('income')}>
        Add income
      </Button>
      <Button Icon={CircleMinus} href={routes.createItem('expense')}>
        Add expense
      </Button>
    </div>
  );
};
