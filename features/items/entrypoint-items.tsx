import React from 'react';

import { getItemsQuery } from './queries/get';
import { ItemsView } from './view-items';

export const Items: React.FC = async () => {
  const items = await getItemsQuery();

  return <ItemsView items={items} />;
};
