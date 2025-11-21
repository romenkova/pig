import 'server-only';

import { db } from '../db';
import { postsTable } from '../schema';

export async function createPost() {
  await db.insert(postsTable).values({ title: 'Another one' });
  return 'ok';
}
