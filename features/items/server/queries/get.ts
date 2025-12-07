'use server';

import { getItems } from '@/lib/db/item/get-many';
import { ItemSelect } from '@/lib/db/types';

interface IFilters {
  month?: string;
  type?: ItemSelect['type'];
}

export const getItemsQuery = async ({ month, type }: IFilters) => {
  const itemsData = await getItems({ month, type });
  return itemsData;
};
