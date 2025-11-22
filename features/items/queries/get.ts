import { getItems } from '@/lib/db/item/get-many';

export const getItemsQuery = async () => {
  const items = await getItems();
  return items;
};
