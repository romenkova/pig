import { Container } from '@/ui';
import { CreateButton } from '@/features/item/ui/create-button';

import { CreateItem } from '@/features/item/entrypoint-create';
import { EditItem } from '@/features/item/entrypoint-update';
import { Items } from '@/features/items/entrypoint-items';
import { Month } from '@/features/month/entrypoint-month';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const id = (await searchParams).id;

  return (
    <>
      <Container size="sm">
        <Month />
        <CreateButton />
        <Items />
      </Container>
      <EditItem id={id} />
      <CreateItem />
    </>
  );
}
