import { Container } from '@/ui/primitives';
import { CreateButton } from '@/features/item/ui/create-button';

import { CreateItem } from '@/features/item/entrypoint-create';
import { EditItem } from '@/features/item/entrypoint-update';
import { Items } from '@/features/items/entrypoint-items';
import { Month } from '@/features/month/entrypoint-month';
import { SearchParamsKey } from '@/lib/utils';

export default async function Home({
  searchParams,
  params,
}: {
  searchParams: Promise<{ [SearchParamsKey.id]?: string }>;
  params: Promise<{ month?: string }>;
}) {
  const id = (await searchParams)[SearchParamsKey.id];
  const month = (await params).month;

  return (
    <>
      <Container size="sm">
        <Month month={month} />
        <CreateButton />
        <Items month={month} />
      </Container>
      <EditItem id={id} />
      <CreateItem />
    </>
  );
}
