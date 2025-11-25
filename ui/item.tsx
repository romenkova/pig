'use client';

import React from 'react';
import { ItemSelect } from '@/lib/db/types';
import { cn, formatCurrency, routes } from '@/lib/utils';
import Link from 'next/link';
import { Card } from './card';
import { usePrefs } from '@/context/user-prefs-context';
import { ItemIcon } from './item-icon';
import { motion } from 'motion/react';

export const Item: React.FC<ItemSelect> = ({
  amount,
  description,
  id,
  name,
  type,
  category,
}) => {
  const { currencyLabel } = usePrefs();

  return (
    <motion.div
      layout="position"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', duration: 0.5 }}
      key={`item-${id}`}
    >
      <Link className="block" scroll={false} href={routes.updateItem(id)}>
        <Card size="sm" className="hover:shadow-md/5 transition-shadow">
          <div className="flex space-x-4 items-start">
            <ItemIcon category={category} type={type} />
            <div className="flex justify-between w-full items-center">
              <div className="pr-4">
                <div className="line-clamp-3 leading-5">{name}</div>
                {description && (
                  <div className="text-sm text-primary-400 line-clamp-3 pt-1">
                    {description}
                  </div>
                )}
              </div>
              <div
                className={cn(
                  'font-medium text-nowrap',
                  type === 'expense' ? 'text-red-muted' : 'text-green-muted'
                )}
              >
                {type === 'expense' ? '-' : '+'}{' '}
                {formatCurrency(amount ?? 0, currencyLabel)}
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};
