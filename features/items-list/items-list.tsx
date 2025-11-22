import { Item } from '@/components/item';
import { IItem } from '@/lib/db/types';
import React from 'react';

interface IProps {
  items: IItem[];
}

export const ItemsList: React.FC<IProps> = async ({ items }) => {
  return (
    <div className="space-y-6 py-4">
      {items.map(({ id, ...item }) => (
        <Item key={id} id={id} {...item} />
      ))}
    </div>
  );
};
