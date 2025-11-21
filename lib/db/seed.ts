import 'dotenv/config';
import { db } from './db';
import { itemsTable } from './schema';

async function main() {
  const income: typeof itemsTable.$inferInsert = {
    name: 'Test income',
    description: 'Description',
    type: 'income',
    amount: 100,
  };

  await db.insert(itemsTable).values(income);
  console.log('New income created!');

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
