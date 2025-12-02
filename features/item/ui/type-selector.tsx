import { ItemSelect } from '@/lib/db/types';
import { Button } from '@/ui/primitives';
import React from 'react';

type ItemType = ItemSelect['type'];

interface IProps {
  value?: ItemType;
  onChange: (type: ItemType) => void;
}

export const TypeSelector: React.FC<IProps> = ({
  value = 'expense',
  onChange,
}) => {
  return (
    <div className="grid grid-cols-3">
      <Button
        className="rounded-r-none border-r-0"
        variant={value === 'income' ? 'primary' : 'white'}
        onClick={() => onChange('income')}
      >
        Income
      </Button>
      <Button
        variant={value === 'expense' ? 'primary' : 'white'}
        className="rounded-none border-l-0"
        onClick={() => onChange('expense')}
      >
        Expense
      </Button>
      <Button
        variant={value === 'subscription' ? 'primary' : 'white'}
        className="rounded-l-none border-l-0"
        onClick={() => onChange('subscription')}
      >
        Subscription
      </Button>
    </div>
  );
};
