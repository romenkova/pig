import { Grid } from '@/features/dashboard/entrypoint-grid';
import { Sidebar } from '@/features/dashboard/entrypoint-sidebar';
import { CreateItem } from '@/features/item/entrypoint-create';
import { EditItem } from '@/features/item/entrypoint-update';
import { SettingsView } from '@/features/user/view-settings';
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
    <div className="flex flex-col sm:flex-row">
      <Sidebar month={month} />
      <Grid month={month} />
      <EditItem id={id} />
      <CreateItem />
      <SettingsView />
    </div>
  );
}
