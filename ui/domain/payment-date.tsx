import { formatDate } from '@/lib/utils/format-date';
import React from 'react';

export const PaymentDate: React.FC<{ date: Date | null }> = ({ date }) => {
  if (!date) return null;

  return <div className="text-sm text-primary-500">{formatDate(date)}</div>;
};
