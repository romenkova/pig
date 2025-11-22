import React from 'react';

import { Item } from '@/ui/item';
import { IItem } from '@/lib/db/types';

interface IProps {
  items: IItem[];
}

export const ItemsView: React.FC<IProps> = async ({ items }) => {
  return (
    <div className="space-y-6 py-4">
      {items.map(({ id, ...item }) => (
        <Item key={id} id={id} {...item} />
      ))}
    </div>
  );
};
