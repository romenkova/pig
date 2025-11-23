import React from 'react';

import { Item } from '@/ui/item';
import { ItemSelect } from '@/lib/db/types';
import { ItemPlaceholder } from '@/ui';

interface IProps {
  items: ItemSelect[];
}

export const ItemsView: React.FC<IProps> = async ({ items }) => {
  return (
    <div className="space-y-4 py-4">
      {items.map(({ id, ...item }) => (
        <Item key={id} id={id} {...item} />
      ))}
      {!items.length && (
        <>
          <p className="text-center text-primary-400">Nothing here yet</p>
          <ItemPlaceholder />
          <ItemPlaceholder />
        </>
      )}
    </div>
  );
};
