'use server';

import React from 'react';

import { getItemsQuery } from './queries/get';
import { ItemsView } from './view-items';

interface IProps {
  month?: string;
}

export const Items: React.FC<IProps> = async ({ month }) => {
  const { data: items } = await getItemsQuery({ month });

  return <ItemsView items={items ?? []} />;
};
