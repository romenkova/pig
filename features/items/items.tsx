import React from 'react';
import { ItemsList } from './views/items-list';
import { ItemSelect } from '@/lib/db/types';
import { getItemsQuery } from './server/queries/get';

interface IProps {
  month?: string;
  title?: string;
  type?: ItemSelect['type'];
}

export const Items: React.FC<IProps> = async ({ month, type, title }) => {
  const { data: items } = await getItemsQuery({ month, type });

  return <ItemsList title={title} type={type} items={items ?? []} />;
};
