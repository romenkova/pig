import { Auth } from '@/features/user/entrypoint-auth';
import { Container } from '@/ui';

export default async function Sign() {
  return (
    <>
      <Container size="sm">
        <Auth />
      </Container>
    </>
  );
}
