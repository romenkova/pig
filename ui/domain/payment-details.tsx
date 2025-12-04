'use client';

import React from 'react';
import { ItemSelect } from '@/lib/db/types';
import { formatRepeats, SearchParamsKey } from '@/lib/utils';
import { PaymentDate } from './payment-date';
import { useItemDate } from '@/hooks/use-item-date';
import { formatDate } from '@/lib/utils/format-date';
import { useNextPayment } from '@/hooks/use-next-payment';
import { useSearchParam } from '@/hooks/use-search-param';

interface IProps {
  repeats: ItemSelect['repeats'];
  repeatsCount: ItemSelect['repeatsCount'];
  startPay: ItemSelect['startPay'];
}

export const PaymentDetails: React.FC<IProps> = ({
  repeats,
  repeatsCount,
  startPay,
}) => {
  const date = useItemDate({ repeats, repeatsCount, startPay });
  const nextPayment = useNextPayment({ repeats, repeatsCount, startPay });

  const { get } = useSearchParam(SearchParamsKey.details);
  const shouldShowDetails = get() === 'true';

  if (shouldShowDetails && repeats !== 'none' && startPay)
    return (
      <div className="text-sm text-primary-500">
        <p>
          {startPay > new Date() ? 'Will start on' : 'Started on'}{' '}
          {formatDate(startPay)}
        </p>
        <p>
          Payment every {repeatsCount > 1 ? repeatsCount : undefined}{' '}
          {formatRepeats(repeats, repeatsCount)}
        </p>
        <p>Next payment on {formatDate(nextPayment)}</p>
      </div>
    );

  return <PaymentDate date={date} />;
};
