import 'dotenv/config';
import { postsTable } from './schema';
import { db } from './db';

async function main() {
  const post: typeof postsTable.$inferInsert = {
    title: 'Test',
  };

  await db.insert(postsTable).values(post);
  console.log('New post created!');

  // const users = await db.select().from(usersTable);
  // console.log('Getting all users from the database: ', users);

  // await db
  //   .update(usersTable)
  //   .set({
  //     age: 31,
  //   })
  //   .where(eq(usersTable.email, user.email));
  // console.log('User info updated!');

  // await db.delete(usersTable).where(eq(usersTable.email, user.email));
  // console.log('User deleted!');
}

main();
