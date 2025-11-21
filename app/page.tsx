import { Container } from '@/components/ui/container';
import { AddItem } from '@/features/add-item';
import { Items } from '@/features/items-list';
import { MonthSelector } from '@/features/month-selector';
import { MonthSummary } from '@/features/month-summary';

export default async function Home() {
  return (
    <Container size="sm">
      <div className="space-y-6">
        <MonthSelector />
        <MonthSummary />
        <AddItem />
        <Items />
      </div>
    </Container>
  );
}
