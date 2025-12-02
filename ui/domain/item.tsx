'use client';

import React from 'react';
import { ItemSelect } from '@/lib/db/types';
import { cn, formatCurrency, routes } from '@/lib/utils';
import Link from 'next/link';
import { usePrefs } from '@/context/user-prefs-context';
import { motion } from 'motion/react';
import { Container } from '../primitives';

export const Item: React.FC<ItemSelect> = ({
  amount,
  id,
  name,
  type,
  category,
  atDay,
  repeats,
  repeatsCount,
  startPay,
}) => {
  const { currencyLabel } = usePrefs();

  return (
    <motion.div
      layout="position"
      transition={{ type: 'spring', duration: 0.5 }}
      key={`item-${id}`}
      className="border-b border-primary-200 first-of-type:border-t"
    >
      <Container className="py-1 hover:bg-primary-50 transition-colors">
        <Link className="block" scroll={false} href={routes.updateItem(id)}>
          <div className="py-1">
            <div className="flex space-x-4 items-start">
              <div className="flex justify-between w-full items-center">
                <div className="pr-2">
                  <div className="">{name}</div>
                  {repeats !== 'none' && (
                    <>
                      <div className="text-sm text-primary-500">
                        Repeats {repeatsCount} {repeats} on {atDay}th
                      </div>
                      <div className="text-sm text-primary-500">
                        Starts {startPay.toLocaleDateString()}
                      </div>
                    </>
                  )}
                  {category !== 'other' && (
                    <span className="text-xs text-nowrap py-0.5 px-2 rounded-lg bg-primary-100 text-primary-600">
                      {category}
                    </span>
                  )}
                </div>
                <div
                  className={cn(
                    'font-medium text-nowrap py-0.5 px-2 rounded-lg',
                    type === 'income' ? 'bg-green-100' : 'bg-red-100'
                  )}
                >
                  {type === 'income' ? '+' : '-1'}{' '}
                  {formatCurrency(amount ?? 0, currencyLabel)}
                </div>
              </div>
            </div>
          </div>
        </Link>
      </Container>
    </motion.div>
  );
};
