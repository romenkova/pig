'use client';

import React from 'react';

import { Card } from '@/ui';
import { MonthSelector } from './ui/month-selector';

export const MonthSummaryView: React.FC = ({}) => {
  return (
    <div>
      <MonthSelector />
      <Card className="my-4" title="November, 2025">
        <div>Summary</div>
      </Card>
    </div>
  );
};
