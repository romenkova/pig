import React from 'react';

import { Item } from '@/ui/item';
import { ItemSelect } from '@/lib/db/types';
import { ItemPlaceholder } from '@/ui';
import { AnimatePresence } from 'motion/react';

interface IProps {
  items: ItemSelect[];
}

export const ItemsView: React.FC<IProps> = async ({ items }) => {
  return (
    <AnimatePresence>
      <div className="space-y-4 py-6">
        <p className="text-center text-primary-400">
          {items.length ? 'Your records' : 'Nothing here yet'}
        </p>
        {items.map(({ id, ...item }) => (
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
