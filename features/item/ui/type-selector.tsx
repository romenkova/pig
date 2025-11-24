import { ItemSelect } from '@/lib/db/types';
import { Button } from '@/ui';
import React from 'react';

type ItemType = ItemSelect['type'];

interface IProps {
  value: ItemType;
  onChange: (type: ItemType) => void;
}

export const TypeSelector: React.FC<IProps> = ({ value, onChange }) => {
  return (
    <div className="grid grid-cols-2">
      <Button
        className="rounded-r-none border-r-0"
        variant={value === 'income' ? 'green' : 'white'}
        size="sm"
        onClick={() => onChange('income')}
      >
        Income
      </Button>
      <Button
        variant={value === 'expense' ? 'red-primary' : 'white'}
        size="sm"
        className="rounded-l-none border-l-0"
        onClick={() => onChange('expense')}
      >
        Expense
      </Button>
    </div>
  );
};
