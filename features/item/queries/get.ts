import { getItem } from '@/lib/db/item/get-one';

export const getItemQuery = async (id?: string) => {
  if (!id) return null;

  const idNum = +id;

  const item = await getItem(idNum);
  return item;
};
