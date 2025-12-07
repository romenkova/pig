import 'server-only';

import { getServerUID } from './get-server-uid';

export async function getIsAuthenticated() {
  try {
    const uid = await getServerUID();
    return !!uid;
  } catch {
    return false;
  }
}
