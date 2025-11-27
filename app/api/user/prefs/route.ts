import { getServerUID } from '@/lib/auth/get-server-uid';
import { getUserPrefs } from '@/lib/db/user/get-prefs';

export async function GET() {
  const id = await getServerUID();
  const prefs = await getUserPrefs(id);
  return Response.json(prefs);
}
