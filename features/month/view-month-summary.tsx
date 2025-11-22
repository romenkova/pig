'use client';

import React from 'react';

import { Card } from '@/ui';
import { MonthSelector } from './ui/month-selector';
import { useMonthSlug } from '@/hooks';
import { formatSlugToLabel } from '@/lib/utils';

export const MonthSummaryView: React.FC = ({}) => {
  const { month } = useMonthSlug();

  return (
    <div className="space-y-10">
      <MonthSelector />
      <Card className="my-4" title={formatSlugToLabel(month)}>
        <div>Summary</div>
      </Card>
    </div>
  );
};
