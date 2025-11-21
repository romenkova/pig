import { getItems } from '@/lib/db/items/get-items';
import React from 'react';
import { ItemsList } from './items-list';

export const Items: React.FC = async () => {
  const items = await getItems();

  return <ItemsList items={items} />;
};
