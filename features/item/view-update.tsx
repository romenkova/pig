'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { UpdateItemForm } from './form-update';
import { Drawer } from '@/ui';
import { ItemSelect } from '@/lib/db/types';
import { SearchParamsKey } from '@/lib/utils';

interface IProps {
  item: ItemSelect | null;
}

export const UpdateItemView: React.FC<IProps> = ({ item }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const id = searchParams.get(SearchParamsKey.id);

  const close = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(SearchParamsKey.id);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <Drawer isOpen={!!id} onOpenChange={close}>
      <div className="mb-4">
        <div className="text-xl font-bold ">Edit record</div>
        <p className="text-primary-500 text-sm">{item?.name}</p>
      </div>
      <UpdateItemForm item={item} close={close} />
    </Drawer>
  );
};
