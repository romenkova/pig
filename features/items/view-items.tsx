'use client';

import React, { useState } from 'react';

import { ItemSelect } from '@/lib/db/types';
import { Button } from '@/ui/primitives';
import { ItemPlaceholder, Item } from '@/ui/domain';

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

  const filteredItems = items.filter((item) =>
    type ? item.type === type : true
  );

  return (
    <div className="space-y-2 py-8">
      <div className="flex items-center justify-between">
        {!items.length && (
          <p className="text-primary-400 py-2">Nothing here yet</p>
        )}
        {!!items.length && (
          <div className="flex space-x-2 items-center justify-end w-full py-2">
            <p className="w-full font-bold text-xl">
              Records ({filteredItems.length})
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
      {filteredItems.map(({ id, ...item }) => (
        <Item key={id} id={id} {...item} />
      ))}
      {items.length > 0 && filteredItems.length === 0 && (
        <p className="text-primary-400 py-2">No matching records</p>
      )}
      {!items.length && (
        <>
          <ItemPlaceholder />
          <ItemPlaceholder />
        </>
      )}
    </div>
  );
};
