import { Grid } from '@/features/dashboard/grid';
import { Sidebar } from '@/features/month/sidebar';
import { CreateItem } from '@/features/item/create';
import { EditItem } from '@/features/item/update';
import { SearchParamsKey, validateMonthSlug } from '@/lib/utils';
import { Settings } from '@/features/user/settings';
import { notFound } from 'next/navigation';

export default async function MonthDashboard({
  searchParams,
  params,
}: {
  searchParams: Promise<{ [SearchParamsKey.id]?: string }>;
  params: Promise<{ month?: string }>;
}) {
  const id = (await searchParams)[SearchParamsKey.id];
  const month = (await params).month; // TODO: validate month value, not found

  if (!validateMonthSlug(month)) notFound();

  return (
    <div className="flex flex-col sm:flex-row">
      <Sidebar month={month} />
      <Grid month={month} />
      <EditItem id={id} />
      <CreateItem />
      <Settings />
    </div>
  );
}
