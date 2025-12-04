'use client';

import React from 'react';
import Link from 'next/link';
import { ItemSelect } from '@/lib/db/types';
import { routes, SearchParamsKey } from '@/lib/utils';
import { usePrefs } from '@/context/user-prefs-context';
import { Container } from '../primitives';
import { useItemDate } from '@/hooks/use-item-date';
import { useSearchParam } from '@/hooks/use-search-param';
import { Amount } from './amount';
import { PaymentDetails } from './payment-details';
import { Category } from './category';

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
  const date = useItemDate({ repeats, repeatsCount, startPay });
  const { get } = useSearchParam(SearchParamsKey.details);
  const shouldShowDetails = get() === 'true';

  // For subscriptions, we only show item either if details are enabled
  // or if the item is due this month
  if (type === 'subscription' && !date && !shouldShowDetails) return null;

  return (
    <div className="border-b border-primary-200 first-of-type:border-t">
      <Container className="py-1 hover:bg-primary-50 transition-colors">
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
