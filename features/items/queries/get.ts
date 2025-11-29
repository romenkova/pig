import { getItems } from '@/lib/db/item/get-many';

interface IFilters {
  month?: string;
}

export const getItemsQuery = async ({ month }: IFilters) => {
  const itemsData = await getItems({ month });
  return itemsData;
};
