import { auth } from '@/lib/auth/auth';
import { routes } from '@/lib/utils';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { ReactNode } from 'react';

type TProps = Readonly<{ children: ReactNode }>;

export default async function RootLayout({ children }: TProps) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect(routes.sign());

  return children;
}
