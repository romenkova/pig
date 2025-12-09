'use client';
import { usePrefs } from '@/context/user-prefs-context';
import { formatCurrency } from '@/lib/utils';
import React from 'react';

interface IProps {
  title: string;
  description: string;
  amount?: number;
}

export const MonthItem: React.FC<IProps> = ({ amount, description, title }) => {
  const { currencyLabel } = usePrefs();

  return (
    <div className="flex justify-between">
      <div className="w-[70%]">
        <div className="font-medium">{title}</div>
        <div className="text-neutral-500 text-sm">{description}</div>
      </div>
      <div className="text-nowrap">{formatCurrency(amount, currencyLabel)}</div>
    </div>
  );
};
