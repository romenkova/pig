import React from 'react';

import { Item } from '@/ui/item';
import { ItemSelect } from '@/lib/db/types';

interface IProps {
  items: ItemSelect[];
}

export const ItemsView: React.FC<IProps> = async ({ items }) => {
  return (
    <div className="space-y-4 py-4">
      {items.map(({ id, ...item }) => (
        <Item key={id} id={id} {...item} />
      ))}
    </div>
  );
};
