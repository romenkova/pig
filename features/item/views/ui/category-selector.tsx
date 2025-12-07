import { ItemSelect } from '@/lib/db/types';
import { Button } from '@/ui/primitives';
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
        className="rounded-r-none"
        variant={value === 'income' ? 'primary' : 'secondary'}
        size="sm"
        onClick={() => onChange('income')}
      >
        Income
      </Button>
      <Button
        variant={value === 'expense' ? 'primary' : 'secondary'}
        size="sm"
        className="rounded-l-none"
        onClick={() => onChange('expense')}
      >
        Expense
      </Button>
    </div>
  );
};
