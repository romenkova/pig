'use client';

import React from 'react';
import { ItemSelect } from '@/lib/db/types';
import { formatRepeats, SearchParamsKey, slugToDate } from '@/lib/utils';
import { PaymentDate } from './payment-date';
import { formatDate } from '@/lib/utils/format-date';
import {
  useItemDate,
  useMonthSlug,
  useNextPayment,
  useSearchParam,
} from '@/hooks';

interface IProps {
  repeats: ItemSelect['repeats'];
  repeatsCount: ItemSelect['repeatsCount'];
  startPay: ItemSelect['startPay'];
  type: ItemSelect['type'];
}

export const PaymentDetails: React.FC<IProps> = ({
  repeats,
  repeatsCount,
  startPay,
  type,
}) => {
  const date = useItemDate({ repeats, repeatsCount, startPay });
  const { month } = useMonthSlug();
  const nextPayment = useNextPayment({
    repeats,
    repeatsCount,
    startPay,
    currentDate: slugToDate(month) ?? undefined,
  });

  const { get } = useSearchParam(SearchParamsKey.details);
  const shouldShowDetails = get() === 'true';

  if (shouldShowDetails && repeats !== 'none' && startPay)
    return (
      <div className="text-sm text-neutral-500">
        <p>
          {startPay > new Date() ? 'Will start on' : 'Started on'}{' '}
          {formatDate(startPay)}
        </p>
        <p>
          Payment every {repeatsCount > 1 && `${repeatsCount} `}
          {formatRepeats(repeats, repeatsCount)}
        </p>
        <p>Next payment on {formatDate(nextPayment)}</p>
      </div>
    );

  if (type === 'subscription') return <PaymentDate date={nextPayment} />;

  return <PaymentDate date={date} />;
};
