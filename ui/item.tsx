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
      exit={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', duration: 0.5 }}
      key={`${id}-${name}`}
    >
      <Link className="block" scroll={false} href={routes.updateItem(id)}>
        <Card size="sm" className="hover:shadow-md/5 transition-shadow">
          <div className="flex space-x-4 items-center">
            <ItemIcon category={category} type={type} />
            <div className="flex justify-between w-full items-center">
              <div>
                <div className="">{name}</div>
                {description && (
                  <div className="text-sm text-primary-400">{description}</div>
                )}
              </div>
              <div
                className={cn(
                  'font-medium',
                  type === 'expense' ? 'text-red-800/70' : 'text-green-600/70'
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
