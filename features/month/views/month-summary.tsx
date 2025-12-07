'use client';

import React from 'react';
import { useMonthSlug } from '@/hooks';
import { formatSlugToLabel } from '@/lib/utils';
import { Summary } from '../server/queries/types';
import { MonthItem } from './ui/month-item';

export const MonthSummaryView: React.FC<Summary> = ({
  total,
  daily,
  diff,
  daysCount,
}) => {
  const { month } = useMonthSlug();

  return (
    <div className="dark:text-neutral-100">
      <div className="text-2xl font-bold">{formatSlugToLabel(month)}</div>
      <div className="my-4 space-y-4">
        <MonthItem
          title="Total income"
          description="Sum of all income records"
          amount={total.income}
        />
        <MonthItem
          title="Total expense"
          description="Sum of all expense records"
          amount={total.expense}
        />
        <MonthItem
          title="Income left"
          description="Expenses - (Income + Subs)"
          amount={diff}
        />
        <MonthItem
          title="Subscriptions"
          description="Spent on subscriptions"
          amount={total.subs}
        />
        <MonthItem
          title={`Daily (${daysCount} days)`}
          description="Spend per day"
          amount={daily}
        />
      </div>
    </div>
  );
};
