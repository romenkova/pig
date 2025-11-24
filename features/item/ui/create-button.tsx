import { routes } from '@/lib/utils';
import { Button } from '@/ui';
import { CircleMinus, CirclePlus } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export const CreateButton: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-2 my-4">
      <Link className="w-full" href={routes.createItem('income')}>
        <Button Icon={CirclePlus} className="w-full">
          Add income
        </Button>
      </Link>
      <Link className="w-full" href={routes.createItem('expense')}>
        <Button Icon={CircleMinus} className="w-full">
          Add expense
        </Button>
      </Link>
    </div>
  );
};
