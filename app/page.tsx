'use server';
import { PiggyBank } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import AnonButton from '@/features/user/ui/anon-button';
import { getIsAuthenticated } from '@/lib/auth/get-is-authenticated';
import { routes } from '@/lib/utils';
import { Button, Container } from '@/ui';

export default async function Home() {
  const isAuthenticated = await getIsAuthenticated();
  if (isAuthenticated) redirect(routes.currentMonth());

  return (
    <>
      <Container size="sm" className="text-center flex flex-col items-center">
        <div className="mb-6 flex flex-col items-center">
          <PiggyBank strokeWidth={2} className="size-16 mb-4" />
          <h1 className="text-4xl font-bold ">Pig</h1>
          <p className="text-lg">monthly budget</p>
        </div>
        <p className="text-lg mb-4">
          Minimalistic web app for logging monthly expenses and income.
        </p>
        <div className="space-y-4 w-full max-w-[300px]">
          <Link className="w-full block" href={routes.sign()}>
            <Button className="w-full">Sign in</Button>
          </Link>
          <AnonButton />
        </div>
      </Container>
    </>
  );
}
