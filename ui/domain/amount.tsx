import { ItemSelect } from '@/lib/db/types';
import { cn, formatCurrency } from '@/lib/utils';
import React from 'react';

interface IProps {
  type: ItemSelect['type'];
  amount: ItemSelect['amount'];
  currencyLabel: string | null;
}

export const Amount: React.FC<IProps> = ({ amount, type, currencyLabel }) => {
  return (
    <div
      className={cn(
        'font-medium text-nowrap py-0.5 px-2 rounded-lg',
        type === 'income'
          ? 'bg-green-100 dark:bg-green-300 dark:text-neutral-900'
          : 'bg-red-100 dark:bg-red-300 dark:text-neutral-900'
      )}
    >
      {type === 'income' ? '+' : '-'}{' '}
      {formatCurrency(amount ?? 0, currencyLabel)}
    </div>
  );
};
