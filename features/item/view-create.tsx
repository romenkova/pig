'use client';

import { SearchParamsKey } from '@/lib/utils';
import { Drawer } from '@/ui/primitives';
import { ItemForm } from './form-item';
import { useSearchParam } from '@/hooks/use-search-param';
import { ItemSelect } from '@/lib/db/types';

export const CreateItemView = () => {
  const { remove, get } = useSearchParam(SearchParamsKey.new);
  const typeParam = get();

  const isCreating = !!typeParam;
  const type = typeParam as ItemSelect['type'];

  return (
    <Drawer isOpen={isCreating} onOpenChange={remove}>
      <ItemForm defaultType={type ?? 'income'} close={remove} />
    </Drawer>
  );
};
