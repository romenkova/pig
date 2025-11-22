'use server';

import { getItem } from '@/lib/db/items/get-item';
import { EditItemDrawer } from './edit-item-drawer';

interface IProps {
  id?: string;
}

export const EditItem: React.FC<IProps> = async ({ id }) => {
  const item = await getItem(id ? +id : null);

  return <EditItemDrawer item={item} />;
};
