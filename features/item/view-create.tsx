'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { SearchParamsKey } from '@/lib/utils';
import { Drawer } from '@/ui/primitives';
import { ItemForm } from './form-item';

export const CreateItemView = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const typeParam = searchParams.get(SearchParamsKey.new);
  const isCreating = !!typeParam;
  const type = typeParam;

  const close = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(SearchParamsKey.new);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <Drawer isOpen={isCreating} onOpenChange={close}>
      <ItemForm defaultType={type ?? 'income'} close={close} />
    </Drawer>
  );
};
