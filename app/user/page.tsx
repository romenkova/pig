import { Prefs } from '@/features/user/entrypoint-prefs';
import { LogOutButton } from '@/features/user/ui/log-out-button';
import { Card, Container } from '@/ui/primitives';

export default async function User() {
  return (
    <Container size="sm" className="flex flex-col items-center gap-4">
      <Card className="w-full" title="Settings">
        <Prefs />
      </Card>
      <LogOutButton />
    </Container>
  );
}
