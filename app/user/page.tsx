import { Prefs } from '@/features/user/entrypoint-prefs';
import { LogOutButton } from '@/features/user/ui/log-out-button';
import { UserDetailsView } from '@/features/user/view-user-details';
import { routes } from '@/lib/utils';
import { Button, Card, Container } from '@/ui';
import Link from 'next/link';

export default async function User() {
  return (
    <Container size="sm" className="flex flex-col items-center gap-4">
      <Card className="w-full" title="Settings">
        <UserDetailsView />
        <Prefs />
        <Link href={routes.sign()}>
          <Button className="w-full">Sign in</Button>
        </Link>
      </Card>
      <LogOutButton />
    </Container>
  );
}
