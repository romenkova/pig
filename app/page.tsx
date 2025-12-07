import { redirect } from 'next/navigation';
import { getIsAuthenticated } from '@/lib/auth/get-is-authenticated';
import { routes } from '@/lib/utils';
import { Landing } from '@/features/user/landing';

export default async function Home() {
  const isAuthenticated = await getIsAuthenticated();
  if (isAuthenticated) redirect(routes.currentMonth());

  return <Landing />;
}
