import React from 'react';
import { MonthSummaryView } from './views/month-summary';
import { getSummaryQuery } from './server/queries/get-summary';

interface IProps {
  month?: string;
}

export const Month: React.FC<IProps> = async ({ month }) => {
  const summary = await getSummaryQuery({ month });

  return <MonthSummaryView {...summary} />;
};
