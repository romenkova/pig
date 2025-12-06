'use client';

import { SearchParamsKey } from '@/lib/utils';
import { Modal } from '@/ui/primitives';
import { ItemForm } from './form-item';
import { useSearchParam } from '@/hooks/use-search-param';
import { ItemSelect } from '@/lib/db/types';

export const CreateItemView = () => {
  const { remove, get } = useSearchParam(SearchParamsKey.new);
  const typeParam = get();

  const isCreating = !!typeParam;
  const type = typeParam as ItemSelect['type'];

  return (
    <Modal title="Create record" isOpen={isCreating} onOpenChange={remove}>
      <ItemForm defaultType={type ?? 'income'} close={remove} />
    </Modal>
  );
};
