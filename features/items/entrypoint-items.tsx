import React from 'react';
import { getItemsQuery } from './queries/get';
import { ItemsView } from './view-items';
import { ItemSelect } from '@/lib/db/types';

interface IProps {
  month?: string;
  description?: string;
  title?: string;
  type?: ItemSelect['type'];
}

export const Items: React.FC<IProps> = async ({
  month,
  description,
  type,
  title,
}) => {
  const { data: items } = await getItemsQuery({ month, type });

  return (
    <ItemsView
      description={description}
      title={title}
      type={type}
      items={items ?? []}
    />
  );
};
