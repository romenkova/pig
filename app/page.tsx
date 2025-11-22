import { Container } from '@/components/ui/container';
import { AddItem } from '@/features/add-item';
import { EditItem } from '@/features/edit-item';
import { Items } from '@/features/items-list';
import { MonthSelector } from '@/features/month-selector';
import { MonthSummary } from '@/features/month-summary';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const id = (await searchParams).id;

  return (
    <>
      <Container size="sm">
        <div>
          <MonthSelector />
          <MonthSummary />
          <AddItem />
          <Items />
        </div>
      </Container>
      <EditItem id={id} />
    </>
  );
}
