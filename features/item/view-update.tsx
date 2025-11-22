'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { UpdateItemForm } from './form-update';
import { Drawer } from '@/ui';
import { IItem } from '@/lib/db/types';

interface IProps {
  item: IItem | null;
}

export const UpdateItemView: React.FC<IProps> = ({ item }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const id = searchParams.get('id');

  const close = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('id');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <Drawer isOpen={!!id} onOpenChange={close}>
      <div className="mb-4">
        <div className="text-xl font-bold ">Edit item</div>
        <p className="text-primary-500 text-sm">{item?.name}</p>
      </div>
      <UpdateItemForm item={item} close={close} />
    </Drawer>
  );
};
