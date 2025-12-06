'use client';

import { Drawer } from '@/ui/primitives';
import { ItemSelect } from '@/lib/db/types';
import { SearchParamsKey } from '@/lib/utils';
import { ItemForm } from './form-item';
import { useSearchParam } from '@/hooks/use-search-param';

interface IProps {
  item: ItemSelect | null;
}

export const UpdateItemView: React.FC<IProps> = ({ item }) => {
  const { remove, get } = useSearchParam(SearchParamsKey.id);
  const id = get();

  return (
    <Drawer isOpen={!!id && !!item} onOpenChange={remove}>
      {item && <ItemForm item={item} close={remove} />}
    </Drawer>
  );
};
