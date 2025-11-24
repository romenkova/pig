'use client';

import React, { useState } from 'react';

import { Item } from '@/ui/item';
import { ItemSelect } from '@/lib/db/types';
import { Button, ItemPlaceholder } from '@/ui';
import { AnimatePresence } from 'motion/react';

interface IProps {
  items: ItemSelect[];
}

export const ItemsView: React.FC<IProps> = ({ items }) => {
  const [type, setType] = useState<ItemSelect['type']>();

  const onSetType = (value: ItemSelect['type']) => {
    setType((prev) => {
      if (prev === value) return undefined;
      return value;
    });
  };

  return (
    <AnimatePresence>
      <div className="space-y-2 py-8">
        <div className="flex items-center justify-between">
          {!items.length && (
            <p className="text-primary-400 py-2">Nothing here yet</p>
          )}
          {!!items.length && (
            <div className="flex space-x-2 items-center justify-end w-full py-2">
              <p className="w-full font-bold text-xl">
                Records ({items.length})
              </p>
              <Button
                onClick={() => onSetType('expense')}
                className="text-nowrap"
                size="sm"
                variant={type === 'expense' ? 'primary' : 'ghost'}
              >
                Expenses
              </Button>
              <Button
                onClick={() => onSetType('income')}
                className="text-nowrap"
                size="sm"
                variant={type === 'income' ? 'primary' : 'ghost'}
              >
                Income
              </Button>
            </div>
          )}
        </div>
        {items
          .filter((item) => (type ? item.type === type : true))
          .map(({ id, ...item }) => (
            <Item key={id} id={id} {...item} />
          ))}
        {!items.length && (
          <>
            <ItemPlaceholder />
            <ItemPlaceholder />
          </>
        )}
      </div>
    </AnimatePresence>
  );
};
