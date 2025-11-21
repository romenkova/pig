import 'server-only';

import { db } from '../db';
import { postsTable } from '../schema';

export async function getPosts() {
  const posts = await db.select().from(postsTable);
  return posts;
}
