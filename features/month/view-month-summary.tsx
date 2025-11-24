'use client';

import React from 'react';

import { Card } from '@/ui';
import { MonthSelector } from './ui/month-selector';
import { useMonthSlug } from '@/hooks';
import { formatCurrency, formatSlugToLabel } from '@/lib/utils';
import { Summary } from './types';
import { usePrefs } from '@/context/user-prefs-context';

export const MonthSummaryView: React.FC<Summary> = ({
  total,
  daily,
  diff,
  daysCount,
}) => {
  const { month } = useMonthSlug();
  const { currencyLabel } = usePrefs();

  return (
    <div className="space-y-10">
      <MonthSelector />
      <Card className="my-4 space-y-2" title={formatSlugToLabel(month)}>
        <div className="flex justify-between">
          <div>Total income</div>
          <div>{formatCurrency(total.income, currencyLabel)}</div>
        </div>
        <div className="flex justify-between">
          <div>Total expense</div>
          <div>{formatCurrency(total.expense, currencyLabel)}</div>
        </div>
        <div className="flex justify-between">
          <div>Left</div>
          <div>{formatCurrency(diff, currencyLabel)}</div>
        </div>
        <div className="flex justify-between">
          <div>Daily ({daysCount} days)</div>
          <div>{formatCurrency(daily, currencyLabel)}</div>
        </div>
      </Card>
    </div>
  );
};
