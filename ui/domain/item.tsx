'use client';

import React from 'react';
import Link from 'next/link';
import { ItemSelect } from '@/lib/db/types';
import {
  isPaymentInMonth,
  routes,
  SearchParamsKey,
  slugToDate,
} from '@/lib/utils';
import { usePrefs } from '@/context/user-prefs-context';
import { Container } from '../primitives';
import { Amount } from './amount';
import { PaymentDetails } from './payment-details';
import { Category } from './category';
import { useMonthSlug, useNextPayment, useSearchParam } from '@/hooks';

export const Item: React.FC<ItemSelect> = ({
  amount,
  id,
  name,
  type,
  category,
  repeats,
  repeatsCount,
  startPay,
}) => {
  const { currencyLabel } = usePrefs();
  const { month } = useMonthSlug();

  const date = useNextPayment({
    repeats,
    repeatsCount,
    startPay,
    currentDate: slugToDate(month) ?? undefined,
  });
  const { get } = useSearchParam(SearchParamsKey.details);
  const shouldShowDetails = get() === 'true';

  // For subscriptions, we only show item either if details are enabled
  // or if the item is due this month
  if (
    type === 'subscription' &&
    !isPaymentInMonth(date, month) &&
    !shouldShowDetails
  )
    return null;

  return (
    <div className="border-b border-neutral-200 dark:border-neutral-700 first-of-type:border-t">
      <Container className="py-1 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
        <Link className="block" scroll={false} href={routes.updateItem(id)}>
          <div className="py-1">
            <div className="flex space-x-4 items-start">
              <div className="flex justify-between w-full items-center">
                <div className="pr-2">
                  <div className="">{name}</div>
                  <PaymentDetails
                    repeats={repeats}
                    repeatsCount={repeatsCount}
                    startPay={startPay}
                    type={type}
                  />
                  <Category category={category} />
                </div>
                <Amount
                  amount={amount}
                  currencyLabel={currencyLabel}
                  type={type}
                />
              </div>
            </div>
          </div>
        </Link>
      </Container>
    </div>
  );
};
