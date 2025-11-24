'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { SearchParamsKey } from '@/lib/utils';
import { Drawer } from '@/ui';
import { CreateItemForm } from './form-create';
import { ItemSelect } from '@/lib/db/types';

export const CreateItemView = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const typeParam = searchParams.get(SearchParamsKey.new);
  const isCreating = !!typeParam;
  const type =
    typeParam === 'income' || typeParam === 'expense' ? typeParam : 'income';

  const close = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(SearchParamsKey.new);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <Drawer isOpen={isCreating} onOpenChange={close}>
      <div className="text-xl font-bold mb-4">Add new record</div>
      <CreateItemForm defaultType={type as ItemSelect['type']} close={close} />
    </Drawer>
  );
};
