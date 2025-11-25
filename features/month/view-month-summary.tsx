'use client';

import React from 'react';
import { Card } from '@/ui';
import { MonthSelector } from './ui/month-selector';
import { useMonthSlug } from '@/hooks';
import { formatSlugToLabel } from '@/lib/utils';
import { Summary } from './types';
import { MonthItem } from './ui/month-item';

export const MonthSummaryView: React.FC<Summary> = ({
  total,
  daily,
  diff,
  daysCount,
}) => {
  const { month } = useMonthSlug();

  return (
    <div className="space-y-10">
      <MonthSelector />
      <div>
        <div className="text-2xl font-bold">{formatSlugToLabel(month)}</div>
        <Card className="my-4 space-y-2">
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
            description="Expenses - Income"
            amount={diff}
          />
          <MonthItem
            title={`Daily (${daysCount} days)`}
            description="How much you can spend per day"
            amount={daily}
          />
        </Card>
      </div>
    </div>
  );
};
