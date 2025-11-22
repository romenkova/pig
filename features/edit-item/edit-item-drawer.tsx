'use client';

import { EditItemForm } from './edit-item-form';
import { Drawer } from '@/components/ui';
import { IItem } from '@/lib/db/types';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface IProps {
  item: IItem | null;
}

export const EditItemDrawer: React.FC<IProps> = ({ item }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const id = searchParams.get('id');

  const close = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('id');
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <Drawer isOpen={!!id} onOpenChange={close}>
      <div>Edit item</div>
      <EditItemForm item={item} close={close} />
    </Drawer>
  );
};
