import { getServerUID } from '@/lib/auth/get-server-uid';
import { getUserPrefs } from '@/lib/db/user/get-prefs';
import { isRedirectError } from 'next/dist/client/components/redirect-error';

export async function GET() {
  try {
    const id = await getServerUID();
    const prefs = await getUserPrefs(id);
    return Response.json(prefs);
  } catch (error) {
    if (isRedirectError(error)) throw error;
    return Response.json({ status: 'error' });
  }
}
